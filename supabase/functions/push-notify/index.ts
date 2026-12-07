// Sends web push notifications.
// 1. Tournament changes: called by the docs_notify database trigger (pg_net).
// 2. Deadline reminders: called every 5 minutes by pg_cron with {"kind":"reminders"}.
//    Sends one reminder 2 hours before the group-stage deadline and before each knockout round deadline.
//    The group stage also gets one Telegram reminder at 18:00 on deadline day (players' remaining matches + rules).
// Both callers send the shared secret in the x-hook-secret header.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

type Obj = Record<string, any>;
const has = (v: unknown) => v !== null && v !== undefined && v !== "";
const RECENT_MS = 60 * 60 * 1000;
const REMIND_MS = 2 * 60 * 60 * 1000;
// Deadlines are saved without a time zone, in the organisers' local time (Maldives, UTC+5).
const LOCAL_OFFSET = "+05:00";
const LOCAL_TZ = "Indian/Maldives";

let secretsCache: Obj | null = null;
async function secrets() {
  if (secretsCache) return secretsCache;
  const { data } = await sb.from("app_secrets").select("name,value");
  secretsCache = Object.fromEntries((data || []).map((r: Obj) => [r.name, r.value]));
  return secretsCache!;
}

async function names(): Promise<Record<string, string>> {
  const { data } = await sb.from("docs").select("id,data->>name").eq("coll", "players");
  return Object.fromEntries((data || []).map((r: Obj) => [r.id, r.name]));
}

function koScore(fmt: string, m: Obj): string {
  const w = m.winner === m.team1 ? 0 : 1;
  const pick = (a: number, b: number) => (w === 0 ? `${a}–${b}` : `${b}–${a}`);
  if (fmt === "bo3" && Array.isArray(m.games)) {
    let a = 0, b = 0;
    m.games.forEach((g: Obj) => { if (has(g?.a) && has(g?.b) && g.a !== g.b) g.a > g.b ? a++ : b++; });
    return a + b ? ` (${pick(a, b)} in games)` : "";
  }
  if (!has(m.score1) || !has(m.score2)) return "";
  let a = Number(m.score1), b = Number(m.score2);
  if (fmt === "2leg" && has(m.leg2Score1) && has(m.leg2Score2)) { a += Number(m.leg2Score1); b += Number(m.leg2Score2); }
  const tb = m.tb && has(m.tb.a) && has(m.tb.b) ? `, tie-breaker ${pick(m.tb.a, m.tb.b)}` : "";
  const pens = m.pens && has(m.pens.a) && has(m.pens.b) ? `, ${pick(m.pens.a, m.pens.b)} on pens` : "";
  return ` ${pick(a, b)}${fmt === "2leg" ? " agg" : ""}${tb}${pens}`;
}

// Same order as the app's standings: points, goal difference, goals scored, wins.
function groupTable(t: Obj, g: Obj) {
  const rows: Record<string, Obj> = {};
  (g.players || []).forEach((p: Obj) => { rows[p.playerId] = { id: p.playerId, pts: 0, gf: 0, ga: 0, w: 0 }; });
  (t.fixtures || []).forEach((f: Obj) => {
    if (f.group !== g.name || !has(f.score1) || !has(f.score2) || f.autoDraw) return; // automatic 0-0s give no points
    const a = rows[f.team1], b = rows[f.team2]; if (!a || !b) return;
    const s1 = Number(f.score1), s2 = Number(f.score2);
    a.gf += s1; a.ga += s2; b.gf += s2; b.ga += s1;
    if (s1 > s2) { a.pts += 3; a.w++; } else if (s2 > s1) { b.pts += 3; b.w++; } else { a.pts++; b.pts++; }
  });
  return Object.values(rows).sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || y.w - x.w);
}

// Private Telegram messages go through the telegram function (players who linked the bot).
// They run in the background so the database trigger gets its answer straight away.
declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void };
function telegramLater(body: Obj) { EdgeRuntime.waitUntil(telegram(body)); }
async function telegram(body: Obj) {
  try {
    const s = await secrets();
    const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/telegram`, { method: "POST", headers: { "Content-Type": "application/json", "x-hook-secret": s.hook_secret }, body: JSON.stringify(body) });
    console.log("telegram", body.action, await r.text());
  } catch (e) { console.error("telegram call failed", e); }
}

const APP = "https://milandhoo-efootball.vercel.app";
const MORE = `📲 <a href="${APP}">Open the MG app</a> for more details`;
const escH = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* Private Telegram message straight from the bot to players who linked it (no group or broadcast). */
async function telegramDirect(msgs: { pid: string; text: string }[]) {
  try {
    const s = await secrets();
    const { data } = await sb.from("telegram_links").select("player_id,chat_id").in("player_id", [...new Set(msgs.map((m) => m.pid))]);
    const chat = new Map((data || []).map((r: Obj) => [r.player_id, r.chat_id]));
    for (const m of msgs) {
      const c = chat.get(m.pid); if (!c) continue;
      const r = await fetch(`https://api.telegram.org/bot${s.telegram_token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: c, text: m.text, parse_mode: "HTML", disable_web_page_preview: true }) });
      const j = await r.json().catch(() => ({}));
      if (!j?.ok) console.error("telegram direct failed", j?.error_code, j?.description);
      await new Promise((res) => setTimeout(res, 40));
    }
  } catch (e) { console.error("telegram direct", e); }
}

/* ---- Community Telegram groups that follow a tournament ----
   A group follows the tournament set in telegram_groups.tid, or else the tournament whose name matches the group title. */
const norm = (x: unknown) => String(x ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");
async function groupsFor(tid: string, tname: string, what: "results" | "reminders"): Promise<number[]> {
  const { data } = await sb.from("telegram_groups").select("chat_id,title,tid,post_results,post_reminders").eq("active", true);
  const tn = norm(tname);
  return (data || []).filter((g: Obj) => (what === "results" ? g.post_results : g.post_reminders) !== false &&
    (g.tid ? g.tid === tid : !!tn && norm(g.title).includes(tn))).map((g: Obj) => g.chat_id);
}
async function postGroups(tid: string, tname: string, what: "results" | "reminders", text: string) {
  try {
    const chats = await groupsFor(tid, tname, what);
    if (!chats.length) return;
    const s = await secrets();
    for (const chat_id of chats) {
      const r = await fetch(`https://api.telegram.org/bot${s.telegram_token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id, text, parse_mode: "HTML", disable_web_page_preview: true }) });
      const j = await r.json().catch(() => ({}));
      if (!j?.ok) {
        console.error("group post failed", j?.error_code, j?.description);
        if (j?.error_code === 403 || /kicked|not a member|chat not found/i.test(j?.description || "")) await sb.from("telegram_groups").update({ active: false, bot_status: "gone", updated_at: new Date().toISOString() }).eq("chat_id", chat_id);
      }
    }
  } catch (e) { console.error("group post", e); }
}
/* Each leg / game of a knockout tie, labelled, from team1's side. */
function koLegList(fmt: string, m: Obj): [string, number, number][] {
  const out: [string, number, number][] = [];
  const add = (l: string, a: unknown, b: unknown) => { if (has(a) && has(b)) out.push([l, Number(a), Number(b)]); };
  if (fmt === "bo3") (m.games || []).forEach((g: Obj, i: number) => add(`Game ${i + 1}`, g?.a, g?.b));
  else if (fmt === "2leg") { add("Leg 1", m.score1, m.score2); add("Leg 2", m.leg2Score1, m.leg2Score2); }
  else add("", m.score1, m.score2);
  if (m.tb) add("Tie-breaker", m.tb.a, m.tb.b);
  if (m.pens) add("Penalties", m.pens.a, m.pens.b);
  return out;
}

async function eventsFor(body: Obj): Promise<Obj[]> {
  const { coll, id, old: o, new: n } = body;
  const out: Obj[] = [];
  if (!n) return out;
  const fresh = (iso?: string) => !iso || Date.now() - Date.parse(iso) < RECENT_MS;
  // Hall of Fame changes are not announced.
  if (coll !== "tournaments" || n.status === "draft") return out;
  const tn = n.name || "Tournament";
  const url = `/#t=${id}`;
  const fr = n.friendly ? `${n.friendly.teams?.[0]?.name || "Team A"} vs ${n.friendly.teams?.[1]?.name || "Team B"}` : "";
  const newTitle = n.friendly ? `New friendly: ${tn}` : `New tournament: ${tn}`;
  if (!o) {
    if (fresh(n.createdAt) && n.status !== "completed") out.push({ title: newTitle, body: fr || (n.status === "open" ? "Registration is open. Check it out!" : "Added to tournaments"), url, tag: "t-" + id });
    return out;
  }
  if (o.status === "draft" && n.status !== "draft") out.push({ title: newTitle, body: fr || "Registration is open. Check it out!", url, tag: "t-" + id });
  if (!o.groupsDrawn && n.groupsDrawn) out.push({ title: `${tn} has started`, body: "Groups and fixtures are out", url, tag: "t-" + id });
  else if (o.status !== "active" && n.status === "active" && !n.groupsDrawn) out.push({ title: `${tn} has started`, body: n.friendly?.mode === "vs" ? "The ties are drawn" : "The bracket is out", url, tag: "t-" + id });
  if (n.format === "group_knockout" && !o.knockoutDrawn && n.knockoutDrawn) out.push({ title: `${tn}: knockout draw is out`, body: "See who plays who in the bracket", url, tag: "t-" + id });

  // Telegram: everyone gets their fixtures when groups or the bracket are drawn;
  // later, the two players of a knockout tie hear as soon as their opponent is known.
  // Friendlies: no Telegram fixtures or certificates (one team's players aren't app players).
  if (n.status === "active" && !n.friendly) {
    const drew = (!o.groupsDrawn && n.groupsDrawn) || (!o.knockoutDrawn && n.knockoutDrawn) || (o.status !== "active" && (n.groupsDrawn || n.knockoutDrawn));
    if (drew) telegramLater({ action: "auto", tid: id });
    // Knockout draw made after a group stage: everyone not through gets a certificate of participation,
    // one call per player (each PDF is CPU-heavy), one after another.
    if (!o.knockoutDrawn && n.knockoutDrawn && (n.groupData || []).length) {
      const q = new Set<string>();
      ((n.knockoutBracket || [])[0] || []).forEach((m: Obj) => { if (m?.team1) q.add(m.team1); if (m?.team2) q.add(m.team2); });
      const out = (n.registrations || []).map((r: Obj) => r.playerId).filter((p: string) => p && !q.has(p) && !String(p).startsWith("gx-"));
      if (q.size && out.length) EdgeRuntime.waitUntil((async () => { for (const pid of out) await telegram({ action: "eliminated", tid: id, pids: [pid] }); })());
    }
    if (!drew && n.knockoutDrawn && o.knockoutDrawn) {
      const before = new Map(((o.knockoutBracket || []).flat()).map((m: Obj) => [m.id, m]));
      const pids: string[] = [];
      ((n.knockoutBracket || []).flat()).forEach((m: Obj) => {
        if (!m || m.isBye || !m.team1 || !m.team2 || m.winner) return;
        const p = before.get(m.id) as Obj | undefined;
        if (p && p.team1 === m.team1 && p.team2 === m.team2) return;
        pids.push(m.team1, m.team2);
      });
      if (pids.length) telegramLater({ action: "auto", tid: id, pids });
    }
  }

  const nm = await names();
  // Short names in notifications ("MG Saanihu" → "Saanihu"); the phone already shows the app name.
  const P = (pid: string) => (nm[pid] || n.guests?.[pid] || "TBD").replace(/^MG\s+/i, "");
  const oldFx = new Map((o.fixtures || []).map((f: Obj) => [f.id, f]));

  // Results for the community group: full names, one line per score entered or changed.
  const F = (pid: string) => nm[pid] || n.guests?.[pid] || "TBD";
  const groupLines: string[] = [];
  (n.fixtures || []).forEach((f: Obj) => {
    if (!has(f.score1) || !has(f.score2) || f.autoDraw) return;
    const p = oldFx.get(f.id) as Obj | undefined;
    if ((f.forfeit || p?.forfeit) && f.forfeit !== p?.forfeit) return; // forfeits get their own announcement below
    if (p && p.score1 === f.score1 && p.score2 === f.score2 && !p.autoDraw) return;
    const where = n.format === "league" ? `Matchday ${f.matchday || ""}`.trim() : f.group ? `Group ${f.group}` : "";
    const fixed = p && has(p.score1) && has(p.score2) && !p.autoDraw;
    groupLines.push(`${fixed ? "Corrected: " : ""}<b>${escH(F(f.team1))} ${f.score1}–${f.score2} ${escH(F(f.team2))}</b>${where ? " · " + escH(where) : ""}`);
  });
  const oldKoG = new Map(((o.knockoutBracket || []).flat()).map((m: Obj) => [m?.id, m]));
  ((n.knockoutBracket || []).flat()).forEach((m: Obj) => {
    if (!m || m.isBye || !m.team1 || !m.team2) return;
    const fmt = n.finalFormat && (m.round === "Final" || m.round === "Third Place") ? n.finalFormat : n.knockoutFormat;
    const p = oldKoG.get(m.id) as Obj | undefined;
    const before = new Map((p && p.team1 === m.team1 && p.team2 === m.team2 ? koLegList(fmt, p) : []).map(([l, a, b]) => [l, `${a}-${b}`]));
    koLegList(fmt, m).forEach(([l, a, b]) => {
      const was = before.get(l);
      if (was === `${a}-${b}`) return;
      groupLines.push(`${was ? "Corrected: " : ""}<b>${escH(F(m.team1))} ${a}–${b} ${escH(F(m.team2))}</b> · ${escH(m.round || "Knockout")}${l ? " · " + escH(l) : ""}`);
    });
    if (m.winner && (!p || p.winner !== m.winner)) groupLines.push(`✅ <b>${escH(F(m.winner))}</b> ${m.round === "Final" ? "wins the Final!" : m.round === "Third Place" ? "takes 3rd place" : "goes through"}${koScore(fmt, m) ? " ·" + escH(koScore(fmt, m)) : ""}`);
  });
  // A player forfeits (or comes back): one clear post in the tournament's community group.
  const oldF = new Set<string>(o.forfeits || []), newF = new Set<string>(n.forfeits || []);
  const stageName = (f: Obj) => (n.format === "league" ? "League" : f.group ? `Group ${f.group}` : "");
  for (const pid of newF) {
    if (oldF.has(pid)) continue;
    const fx = (n.fixtures || []).filter((f: Obj) => f.forfeit && (f.team1 === pid || f.team2 === pid));
    if (!fx.length) continue;
    const wins = fx.filter((f: Obj) => f.forfeit === pid), both = fx.filter((f: Obj) => f.forfeit === "both");
    const lines = wins.map((f: Obj) => { const opp = f.team1 === pid ? f.team2 : f.team1; return `${F(opp)} 3–0 ${F(pid)}  (+3 pts)`; });
    const where = stageName(fx[0]);
    const msg = [
      `🚫 <b>${escH(F(pid))} has forfeited</b>`,
      `${escH(tn)}${where ? " · " + escH(where) : ""}`,
      "",
      wins.length ? `All ${wins.length} of their match${wins.length > 1 ? "es" : ""} go to the opponent as a <b>3–0 win</b> and <b>3 points</b>:` : "",
      wins.length ? `<pre>${escH(lines.join("\n"))}</pre>` : "",
      both.length ? `${both.length} match${both.length > 1 ? "es" : ""} against another player who forfeited count${both.length > 1 ? "" : "s"} as 0–0 with no points.` : "",
      "",
      "The table is updated.",
      "",
      MORE,
    ].filter((x, i, a) => !(x === "" && (i === 0 || a[i - 1] === ""))).join("\n");
    EdgeRuntime.waitUntil(postGroups(id, tn, "results", msg));
  }
  for (const pid of oldF) {
    if (newF.has(pid)) continue;
    EdgeRuntime.waitUntil(postGroups(id, tn, "results", `↩️ <b>${escH(F(pid))}'s forfeit is undone</b>\n${escH(tn)}\n\nTheir matches are back to the scores they had before.\n\n${MORE}`));
  }
  if (groupLines.length && n.status !== "draft")
    EdgeRuntime.waitUntil(postGroups(id, tn, "results", groupLines.length === 1 ? `⚽ ${groupLines[0]}\n\n${MORE}` : `⚽ <b>Results</b>\n${groupLines.map((x) => "• " + x).join("\n")}\n\n${MORE}`));
  // A match result is sent only to the two players in that match (app notification on their own phones + Telegram).
  const personal: Obj[] = [];
  const stageOf = (f: Obj) => (n.format === "league" ? "League" : f.group ? "Group " + f.group : "");
  const quietGroups = n.format === "group_knockout";
  (n.fixtures || []).forEach((f: Obj) => {
    if (!has(f.score1) || !has(f.score2) || f.autoDraw) return; // deadline 0-0s are not sent one by one
    const p = oldFx.get(f.id) as Obj | undefined;
    if (p && p.score1 === f.score1 && p.score2 === f.score2) return;
    const line = `${P(f.team1)} ${f.score1}–${f.score2} ${P(f.team2)}`;
    [[f.team1, f.score1, f.score2], [f.team2, f.score2, f.score1]].forEach(([pid, a, b]) => {
      if (f.forfeit === pid && p?.forfeit !== pid) return; // the player who forfeited isn't sent each 0–3
      if (p?.forfeit && p.forfeit !== f.forfeit) return; // an undone forfeit puts old scores back: not news
      const out = f.forfeit && f.forfeit !== p?.forfeit ? (a > b ? "Forfeit win: 3 points" : "Forfeited") : a > b ? "You won" : a < b ? "You lost" : "Draw";
      personal.push({ pid, title: `Your result: ${line}`, body: `${tn}${stageOf(f) ? " · " + stageOf(f) : ""} · ${out}`, url, tag: `me-${id}-${f.id}` });
    });
  });
  if (quietGroups) {
    const done = (t: Obj, g: string) => { const fx = (t.fixtures || []).filter((f: Obj) => f.group === g); return fx.length > 0 && fx.every((f: Obj) => has(f.score1) && has(f.score2)); };
    (n.groupData || []).forEach((g: Obj) => {
      if (!done(n, g.name) || done(o, g.name)) return;
      const q = Math.max(1, Number(n.qualifyPerGroup) || 1);
      const top = groupTable(n, g).slice(0, q).map((r) => P(r.id));
      out.push({ title: `${tn}: Group ${g.name} is complete`, body: top.length ? `Through to the knockouts: ${top.join(", ")}` : "See the final group standings", url, tag: `grp-${id}-${g.name}` });
    });
  }
  const eliminated: string[] = [];
  // With a 3rd place match, semi-final losers are not out yet; both 3rd place players are, once it is decided.
  const kbN: Obj[][] = n.knockoutBracket || [];
  const hasThird = (kbN.at(-1) || []).some((m: Obj) => m?.round === "Third Place");
  const semiIds = new Set(hasThird && kbN.length >= 2 ? (kbN.at(-2) || []).map((m: Obj) => m?.id) : []);
  const oldKo = new Map(((o.knockoutBracket || []).flat()).map((m: Obj) => [m.id, m]));
  ((n.knockoutBracket || []).flat()).forEach((m: Obj) => {
    if (m.isBye || !m.winner || !m.team1 || !m.team2) return;
    const p = oldKo.get(m.id) as Obj | undefined;
    if (p && p.winner === m.winner) return;
    const loser = m.winner === m.team1 ? m.team2 : m.team1;
    const line = `${P(m.winner)} beat ${P(loser)}${koScore(n.finalFormat && (m.round === "Final" || m.round === "Third Place") ? n.finalFormat : n.knockoutFormat, m)}`;
    personal.push({ pid: m.winner, title: `Your result: ${line}`, body: `${tn} · ${m.round || "Knockout"} · You go through`, url, tag: `me-${id}-${m.id}` });
    personal.push({ pid: loser, title: `Your result: ${line}`, body: `${tn} · ${m.round || "Knockout"} · You are out`, url, tag: `me-${id}-${m.id}` });
    if (m.round === "Third Place") eliminated.push(m.team1, m.team2);
    else if (!semiIds.has(m.id)) eliminated.push(loser);
  });
  // Knocked-out players get a certificate of participation with their tournament stats (one per call, sent once each).
  if (n.status !== "draft" && !n.friendly) eliminated.forEach((pid) => telegramLater({ action: "eliminated", tid: id, pids: [pid] }));
  personal.forEach((r) => { if (r.pid && !String(r.pid).startsWith("gx-")) out.push({ ...r, to: r.pid }); });
  // Telegram: the same result goes privately to each player who linked the bot.
  const tgMsgs = personal.filter((r) => r.pid && !String(r.pid).startsWith("gx-"));
  if (tgMsgs.length) EdgeRuntime.waitUntil(telegramDirect(tgMsgs.map((r) => ({ pid: r.pid, text: `⚽ <b>${escH(r.title)}</b>\n${escH(r.body)}\n\n${MORE}` }))));

  if (o.status !== "completed" && n.status === "completed" && n.friendly?.mode === "vs") {
    const tm = n.friendly.teams || [], r = n.friendly.result || [0, 0];
    out.push({ title: `${tm[0]?.name || "Team A"} ${r[0]}–${r[1]} ${tm[1]?.name || "Team B"}`, body: `${tn} · Final score`, url, tag: "t-" + id });
  }
  if (o.status !== "completed" && n.status === "completed" && n.champion) out.push({ title: `🏆 ${P(n.champion)} won ${tn}!`, body: n.runnerUp ? `Runner-up: ${P(n.runnerUp)}${n.thirdPlace ? " · Third: " + P(n.thirdPlace) : ""}` : "Tournament complete", url, tag: "t-" + id });
  return out;
}

/* ---- Deadline reminders ---- */
function deadlineMs(v: unknown): number {
  if (!has(v)) return NaN;
  const s = String(v);
  const withZone = /([zZ]|[+-]\d\d:?\d\d)$/.test(s) ? s : (s.length === 16 ? s + ":00" : s) + LOCAL_OFFSET;
  return Date.parse(withZone);
}
const localDay = (ms: number) => new Date(ms).toLocaleDateString("en-CA", { timeZone: LOCAL_TZ }); // YYYY-MM-DD
const localAt = (day: string, hhmm: string) => Date.parse(`${day}T${hhmm}:00${LOCAL_OFFSET}`);
const clock = (ms: number) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: LOCAL_TZ });

// Reminders whose deadline is between now and 2 hours from now, for stages that still have matches to play.
async function dueReminders(): Promise<Obj[]> {
  const now = Date.now();
  const soon = (ms: number) => Number.isFinite(ms) && ms > now && ms - now <= REMIND_MS;
  const { data } = await sb.from("docs").select("id,data").eq("coll", "tournaments");
  const out: Obj[] = [];
  for (const row of data || []) {
    const t: Obj = row.data || {};
    if (t.status !== "active") continue;
    const tn = t.name || "Tournament";
    const url = `/#t=${row.id}`;
    const isLeague = t.format === "league";

    const gd = deadlineMs(t.groupDeadline);
    if (t.format !== "single_elimination" && soon(gd) && !t.deadlineProcessed) {
      const left = (t.fixtures || []).filter((f: Obj) => (isLeague || f.group) && !(has(f.score1) && has(f.score2))).length;
      if (left) out.push({
        grp: `⏰ <b>2 hours left</b> · ${escH(tn)}\n${isLeague ? "League" : "Group stage"} deadline: <b>${clock(gd)}</b>\n${left} match${left > 1 ? "es" : ""} still to play.\n\nUnplayed matches count as 0–0 with no points.\nAvoiding a match on purpose is a 3–0 loss.\n\n${MORE}`,
        key: `g:${row.id}:${t.groupDeadline}`,
        title: `⏰ 2 hours left: ${tn}`,
        body: `${isLeague ? "League" : "Group stage"} deadline is ${clock(gd)}. ${left} match${left > 1 ? "es" : ""} still to play; unplayed matches count as 0-0 with no points.`,
        url, tag: `dl-${row.id}-group`,
      });
    }

    // Telegram group reminder: once, at 18:00 on deadline day (or 3 hours before a deadline earlier than 21:00),
    // sent within 30 minutes of that time to players who still have group matches to play.
    if (t.format !== "single_elimination" && Number.isFinite(gd) && gd > now && !t.deadlineProcessed) {
      const anyLeft = (t.fixtures || []).some((f: Obj) => (isLeague || f.group) && !(has(f.score1) && has(f.score2)));
      const at = Math.min(localAt(localDay(gd), "18:00"), gd - 3 * 36e5);
      if (anyLeft && now >= at && now - at < 30 * 60e3) out.push({ tg: { action: "remind", tid: row.id }, key: `g18:${row.id}:${t.groupDeadline}`, telegramOnly: true });
    }

    const dls: Obj = t.rules?.roundDeadlines || {};
    const rounds: Obj[][] = t.knockoutBracket || [];
    for (const [round, val] of Object.entries(dls)) {
      const ms = deadlineMs(val);
      if (!soon(ms)) continue;
      const matches = rounds.find((r) => r?.[0]?.round === round) || [];
      const left = matches.filter((m: Obj) => !m.isBye && m.team1 && m.team2 && !m.winner).length;
      if (!left) continue;
      out.push({
        grp: `⏰ <b>2 hours left</b> · ${escH(tn)}\n${escH(round)} deadline: <b>${clock(ms)}</b>\n${left} tie${left > 1 ? "s" : ""} still to finish.\n\n${MORE}`,
        tg: t.friendly ? undefined : { action: "remind", tid: row.id, round, clock: clock(ms), left: Object.fromEntries(matches.filter((m: Obj) => !m.isBye && m.team1 && m.team2 && !m.winner).flatMap((m: Obj) => [[m.team1, 1], [m.team2, 1]])) },
        key: `k:${row.id}:${round}:${val}`,
        title: `⏰ 2 hours left: ${tn} · ${round}`,
        body: `${round} deadline is ${clock(ms)}. ${left} match${left > 1 ? "es" : ""} still to be played.`,
        url, tag: `dl-${row.id}-${round}`,
      });
    }
  }
  if (!out.length) return out;
  // Each reminder is sent once; a changed deadline gives a new key and a new reminder.
  const { data: sent } = await sb.from("deadline_reminders").select("key").in("key", out.map((r) => r.key));
  const done = new Set((sent || []).map((r: Obj) => r.key));
  const due = out.filter((r) => !done.has(r.key));
  if (due.length) await sb.from("deadline_reminders").insert(due.map((r) => ({ key: r.key })));
  if (due.length) EdgeRuntime.waitUntil((async () => { for (const r of due) if (r.tg) await telegram(r.tg); })());
  // The community group that follows the tournament gets the same 2-hour reminder.
  for (const r of due) if (r.grp) { const tid = String(r.key).split(":")[1]; const row = (data || []).find((x: Obj) => x.id === tid); EdgeRuntime.waitUntil(postGroups(tid, row?.data?.name || "", "reminders", r.grp)); }
  return due.filter((r) => !r.telegramOnly).map(({ key: _k, tg: _t, grp: _g, ...ev }) => ev);
}

Deno.serve(async (req) => {
  try {
    const s = await secrets();
    if (req.method !== "POST" || req.headers.get("x-hook-secret") !== s.hook_secret) return new Response("forbidden", { status: 403 });
    const body = await req.json();
    const events = body?.kind === "reminders" ? await dueReminders() : await eventsFor(body);
    if (!events.length) return Response.json({ sent: 0 });
    webpush.setVapidDetails(s.vapid_subject, s.vapid_public, s.vapid_private);
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,p256dh,auth,player_id");
    let sent = 0;
    const gone: string[] = [];
    for (const ev of events) {
      const { to, pid: _p, ...shown } = ev;
      const payload = JSON.stringify(shown);
      const targets = to ? (subs || []).filter((x: Obj) => x.player_id === to) : (subs || []);
      await Promise.all(targets.map(async (sub: Obj) => {
        try {
          await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload, { TTL: body?.kind === "reminders" ? 60 * 60 : 60 * 60 * 24, urgency: body?.kind === "reminders" ? "high" : "normal" });
          sent++;
        } catch (e: any) {
          if (e?.statusCode === 404 || e?.statusCode === 410) gone.push(sub.endpoint);
          else console.error("push failed", e?.statusCode, e?.body);
        }
      }));
    }
    if (gone.length) await sb.from("push_subscriptions").delete().in("endpoint", [...new Set(gone)]);
    else if (sent) await sb.from("push_subscriptions").update({ last_ok_at: new Date().toISOString() }).in("endpoint", (subs || []).map((x: Obj) => x.endpoint));
    return Response.json({ events: events.length, sent, removed: gone.length });
  } catch (e) {
    console.error(e);
    return new Response("error", { status: 500 });
  }
});

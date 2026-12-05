// Telegram bot @MGefootballbot: players link their Telegram by sharing their phone number,
// then receive their own fixtures privately.
//
// Callers:
// - Telegram webhook (header x-telegram-bot-api-secret-token): /start, contact sharing, /fixtures, /stop.
// - Organisers from the app (signed-in session): {action:"texts"|"send", tid} and {action:"info"}.
// - push-notify (header x-hook-secret): {action:"auto", tid} after a draw, {action:"remind", tid, round?, clock}.
//   The group-stage reminder (sent automatically at 18:00 on deadline day) lists each player's unplayed matches
//   and the deadline rules. Players can also send /deadline; organisers can send it from the app.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { certificatePdf } from "./cert.ts";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const sb = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const APP = "https://milandhoo-efootball.vercel.app";
const TZ = "Indian/Maldives";
const LOCAL_OFFSET = "+05:00";
const BOT = "MGefootballbot";

type Obj = Record<string, any>;
const has = (v: unknown) => v !== null && v !== undefined && v !== "";
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const digits = (s: unknown) => String(s ?? "").replace(/\D/g, "");

let secretsCache: Obj | null = null;
async function secrets() {
  if (secretsCache) return secretsCache;
  const { data } = await sb.from("app_secrets").select("name,value");
  secretsCache = Object.fromEntries((data || []).map((r: Obj) => [r.name, r.value]));
  return secretsCache!;
}
async function tg(method: string, body: Obj) {
  const s = await secrets();
  const r = await fetch(`https://api.telegram.org/bot${s.telegram_token}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return await r.json().catch(() => ({ ok: false }));
}
const say = (chat_id: number, text: string, extra: Obj = {}) => tg("sendMessage", { chat_id, text, parse_mode: "HTML", disable_web_page_preview: true, ...extra });

async function names(): Promise<Record<string, string>> {
  const { data } = await sb.from("docs").select("id,data->>name").eq("coll", "players");
  return Object.fromEntries((data || []).map((r: Obj) => [r.id, r.name]));
}
async function tournament(tid: string): Promise<Obj | null> {
  const { data } = await sb.from("docs").select("id,data").eq("coll", "tournaments").eq("id", tid).maybeSingle();
  return data ? { ...data.data, id: data.id } : null;
}
async function activeTournaments(): Promise<Obj[]> {
  const { data } = await sb.from("docs").select("id,data").eq("coll", "tournaments");
  return (data || []).map((r: Obj) => ({ ...r.data, id: r.id })).filter((t: Obj) => t.status === "active");
}

/* ---- Dates ---- */
function deadlineMs(v: unknown): number {
  if (!has(v)) return NaN;
  const s = String(v);
  return Date.parse(/([zZ]|[+-]\d\d:?\d\d)$/.test(s) ? s : (s.length === 16 ? s + ":00" : s) + LOCAL_OFFSET);
}
function when(v: unknown): string {
  const ms = deadlineMs(v);
  if (!Number.isFinite(ms)) return "";
  const d = new Date(ms);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: TZ }) + ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
}
/* Local calendar helpers (Maldives time). */
const localDay = (ms: number) => new Date(ms).toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
const localAt = (day: string, hhmm: string) => Date.parse(`${day}T${hhmm}:00${LOCAL_OFFSET}`);
const dayName = (ms: number) => new Date(ms).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: TZ });
/* Players must report an opponent who won't play before 23:30 on deadline day (or by the deadline, if that is earlier). */
function reportCutoff(dl: number): number { const c = localAt(localDay(dl), "23:30"); return Math.min(c, dl); }

/* The group-stage deadline rules, written the same way in every reminder. */
function deadlineRules(t: Obj, html = true, now = Date.now()): string[] {
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  const dl = deadlineMs(t.groupDeadline);
  if (!Number.isFinite(dl)) return [];
  const cut = reportCutoff(dl);
  const cutText = cut < dl ? `before 23:30 on ${dayName(dl)}` : `before the deadline (${when(t.groupDeadline)})`;
  return [
    html ? "📌 <b>Rules</b>" : "📌 Rules",
    `• Any match not played by the deadline is counted as ${b("0–0 with no points")} for either player.`,
    now < cut
      ? `• If your opponent doesn't play your match, ${b("inform an admin " + cutText)}. ${b("Reports after that won't be accepted.")}`
      : `• ${b("Reports of an opponent not playing are closed")} since ${b(new Date(cut).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ }))}.`,
    `• A player who avoids a match on purpose gets a ${b("3–0 loss")}: ${b("the win goes to their opponent")}.`,
  ];
}

/* Group-stage deadline reminder for one player: their unplayed matches and the rules. */
function deadlineText(t: Obj, pid: string, nm: Record<string, string>, kind: string, html = true): string | null {
  if (t.status !== "active" || t.format === "single_elimination" || t.deadlineProcessed) return null;
  const dl = deadlineMs(t.groupDeadline), now = Date.now();
  if (!Number.isFinite(dl) || dl <= now) return null;
  const isLeague = t.format === "league";
  const left = (t.fixtures || []).filter((f: Obj) => (f.team1 === pid || f.team2 === pid) && (isLeague || f.group) && !(has(f.score1) && has(f.score2)))
    .sort((a: Obj, c: Obj) => (a.matchday || 0) - (c.matchday || 0));
  if (!left.length) return null;
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  const e = (s: unknown) => (html ? esc(s) : String(s ?? ""));
  const stage = isLeague ? "League" : "Group stage";
  const lines = [`⏰ ${b("Reminder!")}`, "", `🏆 ${b(t.name || "Tournament")}`, `📅 ${e(stage)} deadline: ${b(when(t.groupDeadline))}`, ""];
  lines.push(`${nm[pid] ? b(nm[pid]) + ", you" : "You"} have ${b(`${left.length} match${left.length > 1 ? "es" : ""} left to play`)}:`);
  left.forEach((f: Obj, i: number) => {
    const opp = f.team1 === pid ? f.team2 : f.team1;
    lines.push(`${i + 1}. vs ${b(nm[opp] || "TBD")}${!isLeague && f.group ? `  (Group ${e(f.group)})` : ""}`);
  });
  lines.push("", ...deadlineRules(t, html, now), "", `Table and results: ${APP}/#t=${t.id}`);
  return lines.join("\n");
}

/* ---- Knockout briefing: rules + match settings for qualifiers, a thank-you for everyone else ---- */
const MATCH_LABELS: [string, string, (v: string) => string][] = [
  ["time", "Match time", (v) => `${v} minutes`],
  ["extra", "Extra time", (v) => v],
  ["pens", "Penalties", (v) => v],
  ["subs", "Substitutions", (v) => v],
  ["windows", "Sub pauses", (v) => v],
  ["condition", "Player condition", (v) => v],
  ["injuries", "Injuries", (v) => v],
  ["tiebreak", "When level on aggregate", (v) => (v === "PENS" ? "Straight to penalties" : "Tie-breaker match")],
];
function settingsLines(m: Obj | undefined, html: boolean): string[] {
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  if (!m) return [];
  return MATCH_LABELS.filter(([k]) => has(m[k])).map(([k, l, f]) => `• ${l}: ${b(f(String(m[k])))}`);
}
/* Rules are stored with {placeholders} that follow the tournament's settings (same wording as the app). */
function fmtDT(v: unknown): string {
  const ms = deadlineMs(v);
  if (!Number.isFinite(ms)) return "the deadline";
  const d = new Date(ms);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: TZ }) + " · " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
}
function koPairingText(q: unknown): string {
  return q === 4 ? "1st vs 4th and 2nd vs 3rd" : q === 2 ? "group winners vs runners-up" : q === 1 ? "group winners against each other" : "higher-placed players face lower-placed players";
}
function fillRules(t: Obj, text: unknown): string {
  const set = t.groupsSetAtStart || t.groupsDrawn;
  const fin = t.rules?.roundDeadlines?.Final;
  return String(text || "").split("\n").map((line) => {
    if (/\{(groups|qualify)\}/.test(line) && !set) return "The number of groups and the players who qualify from each group will be announced when registration closes.";
    return line.replace(/\{groups\}/g, String(t.groups ?? "")).replace(/\{qualify\}/g, String(t.qualifyPerGroup ?? ""))
      .replace(/\{groupDeadline\}/g, has(t.groupDeadline) ? fmtDT(t.groupDeadline) : "the deadline")
      .replace(/\{finalDeadline\}/g, has(fin) ? fmtDT(fin) : "the deadline")
      .replace(/\{koPairing\}/g, set ? koPairingText(t.qualifyPerGroup) : "set when the groups are drawn")
      .replace(/\{\w+\}/g, "");
  }).join("\n");
}
function ruleLines(txt: unknown): string[] {
  return String(txt || "").split(/\n+/).map((x) => x.trim()).filter(Boolean).map((x) => `• ${esc(x)}`);
}
function koFirstRound(t: Obj): Obj[] { return ((t.knockoutBracket || [])[0] || []).filter((m: Obj) => m && !m.isBye); }
function koQualifiers(t: Obj): Set<string> {
  const s = new Set<string>();
  ((t.knockoutBracket || [])[0] || []).forEach((m: Obj) => { if (m?.team1) s.add(m.team1); if (m?.team2) s.add(m.team2); });
  return s;
}
function koBriefText(t: Obj, pid: string, nm: Record<string, string>, html = true): string | null {
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  const r = t.rules || {};
  const first = koFirstRound(t);
  const tie = first.find((m: Obj) => m.team1 === pid || m.team2 === pid);
  const round = first[0]?.round || "Knockout stage";
  const lines = [`🏆 ${b(t.name || "Tournament")}`, `🎉 ${b("Congratulations, " + (nm[pid] || "you're through") + "!")} You're in the ${b(round)}.`, ""];
  if (tie) {
    const opp = tie.team1 === pid ? tie.team2 : tie.team1;
    lines.push(`Your opponent: ${b(nm[opp] || "TBD")}`);
    const dl = r.roundDeadlines?.[round];
    if (dl) lines.push(`⏰ ${esc(round)} deadline: ${b(when(dl))}`);
    lines.push("");
  }
  const ko = ruleLines(fillRules(t, r.koRules)), kos = settingsLines(r.koMatch, html);
  if (ko.length) lines.push(html ? "📋 <b>Knockout stage rules</b>" : "📋 Knockout stage rules", ...ko, "");
  if (kos.length) lines.push(html ? "⚙️ <b>Knockout match settings</b>" : "⚙️ Knockout match settings", ...kos, "");
  const tb = ruleLines(fillRules(t, r.tbRules)), tbs = settingsLines(r.tbMatch, html);
  if (tb.length) lines.push(html ? "⚖️ <b>Tie-breaker rules</b>" : "⚖️ Tie-breaker rules", ...tb, "");
  if (tbs.length) lines.push(html ? "⚙️ <b>Tie-breaker match settings</b>" : "⚙️ Tie-breaker match settings", ...tbs, "");
  lines.push(`Good luck! Bracket and results: ${APP}/#t=${t.id}`);
  return lines.join("\n");
}
function thanksText(t: Obj, pid: string, nm: Record<string, string>, html = true): string {
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  const round = koFirstRound(t)[0]?.round || "knockout stage";
  return [
    `🙏 ${b("Thank you for taking part, " + (nm[pid] || "player") + "!")}`,
    "",
    `You didn't make it to the ${esc(round)} of ${b(t.name || "the tournament")} this time, but thank you for playing and being part of it.`,
    "",
    "We hope to see you in the next tournament as well. More great news and opportunities are coming!",
    "",
    b("— From Team MG"),
  ].join("\n");
}

/* ---- Knockout helpers ---- */
// Scores of each leg/game of a tie, from team1's side: [[a,b], ...] (tie-breaker included).
// The Final (and the 3rd place match, which follows the Final's rules) can have its own match format.
const THIRD = "Third Place";
const isLastRound = (m: Obj) => m?.round === "Final" || m?.round === THIRD;
const fmtOf = (t: Obj, m: Obj) => (t.finalFormat && isLastRound(m) ? t.finalFormat : t.knockoutFormat);
// Round deadlines are stored by round name; the 3rd place match shares the Final's deadline.
const dlRound = (r: string) => (r === THIRD ? "Final" : r);
// Losers who are out of the tournament. Semi-final losers still have the 3rd place match to play, so they
// only count once it is decided, and then both of its players (3rd and 4th) are done.
function knockedOut(t: Obj): string[] {
  const kb: Obj[][] = t.knockoutBracket || [];
  const third = (kb.at(-1) || []).find((m: Obj) => m?.round === THIRD);
  const semis = new Set(third && kb.length >= 2 ? (kb.at(-2) || []).map((m: Obj) => m?.id) : []);
  const out = new Set<string>();
  kb.flat().forEach((m: Obj) => {
    if (!m || m.isBye || !m.winner || !m.team1 || !m.team2 || semis.has(m.id)) return;
    if (m.round === THIRD) { out.add(m.team1); out.add(m.team2); return; }
    out.add(m.winner === m.team1 ? m.team2 : m.team1);
  });
  return [...out];
}
function tieLegs(t: Obj, m: Obj): number[][] {
  const out: number[][] = [];
  const add = (a: unknown, b: unknown) => { if (has(a) && has(b)) out.push([Number(a), Number(b)]); };
  const f = fmtOf(t, m);
  if (f === "bo3" && Array.isArray(m.games)) m.games.forEach((g: Obj) => add(g?.a, g?.b));
  else { add(m.score1, m.score2); if (f === "2leg") add(m.leg2Score1, m.leg2Score2); }
  if (m.tb) add(m.tb.a, m.tb.b);
  return out;
}
// A player's whole-tournament record: group matches (no-result 0-0s excluded) and every knockout leg.
function playerRecord(t: Obj, pid: string) {
  const r = { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 };
  const add = (f: number, a: number) => { r.p++; r.gf += f; r.ga += a; if (f > a) r.w++; else if (f < a) r.l++; else r.d++; };
  (t.fixtures || []).forEach((f: Obj) => {
    if (f.autoDraw || !has(f.score1) || !has(f.score2) || (f.team1 !== pid && f.team2 !== pid)) return;
    const me1 = f.team1 === pid; add(Number(me1 ? f.score1 : f.score2), Number(me1 ? f.score2 : f.score1));
  });
  (t.knockoutBracket || []).flat().forEach((m: Obj) => {
    if (!m || m.isBye || (m.team1 !== pid && m.team2 !== pid)) return;
    const me1 = m.team1 === pid; tieLegs(t, m).forEach(([a, b]) => add(me1 ? a : b, me1 ? b : a));
  });
  return r;
}
// The last knockout round a player reached ("Round of 16", "Final", ...), and whether they won it.
function stageReached(t: Obj, pid: string): string {
  let last = "";
  (t.knockoutBracket || []).forEach((round: Obj[]) => round.forEach((m: Obj) => { if (m && !m.isBye && (m.team1 === pid || m.team2 === pid)) last = m.round || last; }));
  if (last === THIRD) { const m = (t.knockoutBracket || []).flat().find((x: Obj) => x?.round === THIRD); return m?.winner ? (m.winner === pid ? "3rd place" : "4th place") : "Semi Finals"; }
  if (last === "Final") { const f = (t.knockoutBracket || []).flat().find((m: Obj) => m?.round === "Final"); if (f?.winner) return f.winner === pid ? "Champion" : "Runner-up"; }
  return last || "Group stage";
}
// The round whose ties are being played now: the first one with an undecided tie between two players.
function currentKoRound(t: Obj): Obj[] {
  for (const r of t.knockoutBracket || []) { const open = (r || []).filter((m: Obj) => m && !m.isBye && m.team1 && m.team2 && !m.winner); if (open.length) return open; }
  return [];
}
function koRemindText(t: Obj, m: Obj, pid: string, nm: Record<string, string>): string {
  const b = (s: string) => `<b>${esc(s)}</b>`;
  const round = m.round || "Knockout";
  const dl = t.rules?.roundDeadlines?.[dlRound(round)];
  const dlMs = deadlineMs(dl);
  const today = Number.isFinite(dlMs) && localDay(dlMs) === localDay(Date.now());
  const me1 = m.team1 === pid, opp = me1 ? m.team2 : m.team1;
  const kf = fmtOf(t, m);
  const labels = kf === "2leg" ? ["Leg 1", "Leg 2"] : kf === "bo3" ? ["Game 1", "Game 2", "Game 3"] : ["Match"];
  const raw = kf === "2leg" ? [[m.score1, m.score2], [m.leg2Score1, m.leg2Score2]] : kf === "bo3" ? (m.games || [{}, {}, {}]).map((g: Obj) => [g?.a, g?.b]) : [[m.score1, m.score2]];
  const legs = labels.map((l, i) => { const x = raw[i] || []; return has(x[0]) && has(x[1]) ? `• ${l}: ${b(`${me1 ? x[0] : x[1]}–${me1 ? x[1] : x[0]}`)} ✅` : `• ${l}: ${b("not played yet")}`; });
  return [
    `⏰ ${b("Reminder!")}`, "",
    `🏆 ${b(t.name || "Tournament")}`,
    `${esc(round)} · your tie vs ${b(nm[opp] || "TBD")}`,
    dl ? `📅 Deadline: ${b((today ? "TONIGHT · " : "") + when(dl))}` : "", "",
    ...legs, "",
    `Please finish your tie ${b("before the deadline")} and post the full-time screenshots in the knockout screenshots topic.`,
    "", `Bracket: ${APP}/#t=${t.id}`,
  ].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
}

const COMMANDS = [
  { command: "fixtures", description: "My fixtures" },
  { command: "results", description: "My results" },
  { command: "standings", description: "My group table" },
  { command: "deadlines", description: "Every deadline" },
  { command: "deadline", description: "Matches left before the group deadline" },
  { command: "stop", description: "Unlink this Telegram" },
];
const KO_FMT: Obj = { bo3: "best of 3 games", "2leg": "two legs, aggregate score", single: "one match" };

/* ---- A player's fixtures as a message. html=false gives plain text for WhatsApp / SMS. ---- */
function fixturesText(t: Obj, pid: string, nm: Record<string, string>, html = true): string | null {
  const b = (s: string) => (html ? `<b>${esc(s)}</b>` : s);
  const e = (s: unknown) => (html ? esc(s) : String(s ?? ""));
  const P = (id: string) => nm[id] || "TBD";
  const link = `${APP}/#t=${t.id}`;
  const lines: string[] = [];
  const isLeague = t.format === "league";

  // Knockout: the player's tie that is still to be decided, in the latest drawn round.
  const rounds: Obj[][] = t.knockoutBracket || [];
  let koTie: Obj | null = null, koRound = "";
  if (t.knockoutDrawn) {
    for (const r of rounds) for (const m of r || []) {
      if (!m || m.isBye || !(m.team1 === pid || m.team2 === pid)) continue;
      if (!m.winner && m.team1 && m.team2) { koTie = m; koRound = m.round || "Knockout"; }
    }
  }
  if (koTie) {
    const opp = koTie.team1 === pid ? koTie.team2 : koTie.team1;
    const dl = t.rules?.roundDeadlines?.[dlRound(koRound)];
    lines.push(`🏆 ${b(t.name || "Tournament")}`, `${e(koRound)} · ${KO_FMT[fmtOf(t, koTie)] || KO_FMT.single}`, "");
    lines.push(`Your opponent: ${b(P(opp))}`);
    if (dl) lines.push(`⏰ Play by: ${b(when(dl))}`);
    lines.push("", `Good luck, ${e(P(pid))}!`, `See the bracket: ${link}`);
    return lines.join("\n");
  }

  // Group stage / league
  const fx = (t.fixtures || []).filter((f: Obj) => f.team1 === pid || f.team2 === pid);
  if (!fx.length || !t.groupsDrawn) return null;
  const group = fx[0].group;
  const left = fx.filter((f: Obj) => !(has(f.score1) && has(f.score2)));
  // Once the knockout is drawn, players without a tie to play only hear about unfinished group matches.
  if (t.knockoutDrawn && !left.length) return null;
  lines.push(`🏆 ${b(t.name || "Tournament")}`);
  lines.push(isLeague ? `League · ${fx.length} matches` : `Group ${e(group)} · ${fx.length} matches`);
  if (t.groupDeadline) lines.push(`⏰ Deadline: ${b(when(t.groupDeadline))}`);
  lines.push("", `Your fixtures, ${e(P(pid))}:`);
  fx.sort((a: Obj, c: Obj) => (a.matchday || 0) - (c.matchday || 0)).forEach((f: Obj, i: number) => {
    const home = f.team1 === pid, opp = home ? f.team2 : f.team1;
    const done = has(f.score1) && has(f.score2);
    const res = done ? (f.autoDraw ? "  ⛔ not played (0–0, no points)" : (() => { const me = home ? f.score1 : f.score2, them = home ? f.score2 : f.score1; return `  ${me > them ? "✅" : me < them ? "❌" : "➖"} ${me}–${them}`; })()) : "";
    lines.push(`${i + 1}. vs ${done ? e(P(opp)) : b(P(opp))}${res}`);
  });
  lines.push("", left.length ? `${left.length} match${left.length > 1 ? "es" : ""} to play.` : "All your matches are played.");
  lines.push("");
  lines.push(`Table and results: ${link}`);
  return lines.join("\n");
}

/* ---- Player menu: Fixtures, Results, Standings, Deadlines ---- */
const MENU = { fixtures: "📅 Fixtures", results: "✅ Results", standings: "📊 Standings", deadlines: "⏰ Deadlines" };
function menuKeyboard() {
  return { reply_markup: { keyboard: [[{ text: MENU.fixtures }, { text: MENU.results }], [{ text: MENU.standings }, { text: MENU.deadlines }]], resize_keyboard: true, is_persistent: true } };
}
async function allTournaments(): Promise<Obj[]> {
  const { data } = await sb.from("docs").select("id,data").eq("coll", "tournaments");
  return (data || []).map((r: Obj) => ({ ...r.data, id: r.id }));
}
const inT = (t: Obj, pid: string) => (t.registrations || []).some((r: Obj) => r.playerId === pid);
const tTime = (t: Obj) => Date.parse(t.completedAt || t.startDateTime || t.date || t.createdAt || "") || 0;
/* The tournaments a player's menu shows: live ones they're in; if none, the latest finished one they played. */
async function playerTournaments(pid: string, opts: { open?: boolean } = {}): Promise<Obj[]> {
  const all = (await allTournaments()).filter((t) => inT(t, pid) && t.format !== "friendly" && !t.isFriendly);
  const live = all.filter((t) => t.status === "active" || (opts.open && t.status === "open"));
  if (live.length) return live.sort((a, b) => tTime(b) - tTime(a));
  const done = all.filter((t) => t.status === "completed").sort((a, b) => tTime(b) - tTime(a));
  return done.slice(0, 1);
}
const shortName = (s: string, n = 13) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const pad = (s: unknown, n: number, right = false) => { const x = String(s); return right ? x.padStart(n) : x.padEnd(n); };

/* Group (or league) table for the player's group, ranked like the app: points, goal difference, goals, wins. */
function groupTable(t: Obj, gname: string | null) {
  const g = (t.groupData || []).find((x: Obj) => x.name === gname) || (t.format === "league" ? (t.groupData || [])[0] : null);
  if (!g) return null;
  const rows: Record<string, Obj> = {};
  g.players.forEach((p: Obj) => { rows[p.playerId] = { pid: p.playerId, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }; });
  (t.fixtures || []).forEach((f: Obj) => {
    if (f.group !== g.name || !has(f.score1) || !has(f.score2)) return;
    const a = rows[f.team1], b = rows[f.team2];
    if (!a || !b) return;
    a.p++; b.p++;
    if (f.autoDraw) return; // not played by the deadline: counts as played, no goals, no points
    const s1 = Number(f.score1), s2 = Number(f.score2);
    a.gf += s1; a.ga += s2; b.gf += s2; b.ga += s1;
    if (s1 > s2) { a.w++; a.pts += 3; b.l++; } else if (s2 > s1) { b.w++; b.pts += 3; a.l++; } else { a.d++; b.d++; a.pts++; b.pts++; }
  });
  const list = Object.values(rows).sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || y.w - x.w);
  return { name: g.name, list };
}
function standingsText(t: Obj, pid: string, nm: Record<string, string>): string {
  const lines = [`📊 <b>${esc(t.name || "Tournament")}</b>`];
  if (!t.groupsDrawn || !(t.groupData || []).length) {
    if (t.knockoutDrawn) lines.push("", "This tournament has no group table.");
    else lines.push("", "The groups haven't been drawn yet. You'll see your group table here once they are.");
    return lines.concat(koStatusLines(t, pid, nm), ["", `Full tables: ${APP}/#t=${t.id}`]).join("\n");
  }
  const myGroup = (t.fixtures || []).find((f: Obj) => (f.team1 === pid || f.team2 === pid) && f.group)?.group
    ?? (t.groupData || []).find((g: Obj) => g.players.some((p: Obj) => p.playerId === pid))?.name ?? null;
  const tb = groupTable(t, myGroup);
  if (!tb) return lines.concat(["", "You're not in a group in this tournament.", "", `Full tables: ${APP}/#t=${t.id}`]).join("\n");
  const isLeague = t.format === "league";
  const q = isLeague ? 0 : Number(t.qualifyPerGroup) || 0;
  lines.push(isLeague ? "League table" : `Group ${esc(tb.name)}${q ? ` · top ${q} go through` : ""}`);
  const W = 11;
  const head = `${pad("#", 2, true)} ${pad("Player", W)} ${pad("P", 2, true)} ${pad("W", 2, true)} ${pad("D", 2, true)} ${pad("L", 2, true)} ${pad("GD", 3, true)} ${pad("Pts", 3, true)}`;
  const body = tb.list.map((r: Obj, i: number) => {
    const gd = r.gf - r.ga;
    const row = `${pad(i + 1, 2, true)} ${pad(shortName(nm[r.pid] || "?", W), W)} ${pad(r.p, 2, true)} ${pad(r.w, 2, true)} ${pad(r.d, 2, true)} ${pad(r.l, 2, true)} ${pad((gd > 0 ? "+" : "") + gd, 3, true)} ${pad(r.pts, 3, true)}${r.pid === pid ? " ◀" : ""}`;
    return q && i === q - 1 && i < tb.list.length - 1 ? row + "\n" + "-".repeat(head.length) : row;
  });
  lines.push(`<pre>${esc([head, ...body].join("\n"))}</pre>`);
  const me = tb.list.findIndex((r: Obj) => r.pid === pid);
  if (me >= 0) lines.push(`You're <b>${ordinal(me + 1)}</b> with <b>${tb.list[me].pts} pts</b>.`);
  return lines.concat(koStatusLines(t, pid, nm), ["", `All groups: ${APP}/#t=${t.id}`]).join("\n");
}
const ordinal = (n: number) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
/* Where the player stands in the knockout stage. */
function koStatusLines(t: Obj, pid: string, nm: Record<string, string>): string[] {
  if (!t.knockoutDrawn) return [];
  const ties = (t.knockoutBracket || []).flat().filter((m: Obj) => m && !m.isBye && (m.team1 === pid || m.team2 === pid));
  if (!ties.length) return ["", "Knockout stage: you didn't qualify this time."];
  const last = ties[ties.length - 1];
  const opp = last.team1 === pid ? last.team2 : last.team1;
  if (!last.winner) return ["", `Knockout stage: <b>${esc(last.round || "Knockout")}</b> vs <b>${esc(nm[opp] || "TBD")}</b>.`];
  const stage = stageReached(t, pid);
  return ["", last.winner === pid ? (stage === "Champion" ? "🏆 <b>Champion!</b>" : stage === "3rd place" ? "🥉 <b>3rd place</b>" : `Knockout stage: you won your <b>${esc(last.round)}</b> tie.`) : `Knockout stage: out in the <b>${esc(stage === "Runner-up" ? "Final (runner-up)" : last.round)}</b>.`];
}

/* The player's played matches and record. */
function resultsText(t: Obj, pid: string, nm: Record<string, string>): string {
  const lines = [`✅ <b>${esc(t.name || "Tournament")}</b>`, "Your results"];
  const out: string[] = [];
  (t.fixtures || []).filter((f: Obj) => (f.team1 === pid || f.team2 === pid) && has(f.score1) && has(f.score2))
    .sort((a: Obj, c: Obj) => (a.matchday || 0) - (c.matchday || 0))
    .forEach((f: Obj) => {
      const home = f.team1 === pid, opp = home ? f.team2 : f.team1;
      const where = t.format === "league" ? `MD${f.matchday || ""}` : `Grp ${f.group || ""}`;
      if (f.autoDraw) { out.push(`⛔ vs ${esc(nm[opp] || "TBD")} · not played (0–0, no points) · ${esc(where)}`); return; }
      const me = Number(home ? f.score1 : f.score2), them = Number(home ? f.score2 : f.score1);
      out.push(`${me > them ? "🟢" : me < them ? "🔴" : "⚪"} <b>${me}–${them}</b> vs ${esc(nm[opp] || "TBD")} · ${esc(where)}`);
    });
  (t.knockoutBracket || []).flat().forEach((m: Obj) => {
    if (!m || m.isBye || (m.team1 !== pid && m.team2 !== pid)) return;
    const legs = tieLegs(t, m); if (!legs.length) return;
    const me1 = m.team1 === pid, opp = me1 ? m.team2 : m.team1;
    const sc = legs.map(([a, b]) => `${me1 ? a : b}–${me1 ? b : a}`).join(", ");
    const res = m.winner ? (m.winner === pid ? "🟢 through" : "🔴 out") : "⏳ in progress";
    out.push(`${res} · <b>${esc(m.round || "Knockout")}</b> vs ${esc(nm[opp] || "TBD")}: ${sc}`);
  });
  if (!out.length) return lines.concat(["", "No results yet. Your scores appear here once your matches are played.", "", `Fixtures: ${APP}/#t=${t.id}`]).join("\n");
  const r = playerRecord(t, pid);
  lines.push("", ...out, "", `Record: <b>${r.p}</b> played · <b>${r.w}</b>W <b>${r.d}</b>D <b>${r.l}</b>L · goals <b>${r.gf}–${r.ga}</b>`, "", `All results: ${APP}/#t=${t.id}`);
  return lines.join("\n");
}

/* Every deadline of the tournament in date order, with what's next and how many matches the player has left. */
function deadlinesText(t: Obj, pid: string): string {
  const now = Date.now();
  const items: { label: string; at: string }[] = [];
  if (t.status === "open" && has(t.regDeadline)) items.push({ label: "Registration closes", at: t.regDeadline });
  if (has(t.startDateTime) && t.status === "open") items.push({ label: "Tournament starts", at: t.startDateTime });
  if (has(t.groupDeadline) && t.format !== "single_elimination") items.push({ label: t.format === "league" ? "League deadline" : "Group stage deadline", at: t.groupDeadline });
  Object.entries(t.rules?.roundDeadlines || {}).forEach(([round, at]) => { if (has(at)) items.push({ label: round === "Final" && t.thirdPlaceMatch ? "Final & 3rd place" : round, at: String(at) }); });
  items.sort((a, b) => deadlineMs(a.at) - deadlineMs(b.at));
  const lines = [`⏰ <b>${esc(t.name || "Tournament")}</b>`, "Deadlines (Maldives time)", ""];
  if (!items.length) return lines.concat(["The deadlines haven't been set yet. You'll see them here once the admins add them."]).join("\n");
  const nextI = items.findIndex((x) => deadlineMs(x.at) > now);
  items.forEach((x, i) => {
    const past = deadlineMs(x.at) <= now;
    lines.push(`${past ? "☑️" : i === nextI ? "👉" : "▫️"} ${i === nextI ? `<b>${esc(x.label)}</b>` : esc(x.label)}: ${i === nextI ? `<b>${esc(when(x.at))}</b>` : esc(when(x.at))}${past ? " (passed)" : i === nextI ? "  ← next" : ""}`);
  });
  if (t.status === "active" && !t.deadlineProcessed && deadlineMs(t.groupDeadline) > now) {
    const left = (t.fixtures || []).filter((f: Obj) => (f.team1 === pid || f.team2 === pid) && (t.format === "league" || f.group) && !(has(f.score1) && has(f.score2))).length;
    lines.push("", left ? `You have <b>${left} match${left > 1 ? "es" : ""}</b> left before the ${t.format === "league" ? "league" : "group stage"} deadline. Unplayed matches count as 0–0 with no points.` : "✅ All your group matches are played.");
  }
  const tie = currentKoRound(t).find((m: Obj) => m.team1 === pid || m.team2 === pid);
  if (tie) { const dl = t.rules?.roundDeadlines?.[dlRound(tie.round)]; if (dl) lines.push("", `Your <b>${esc(tie.round)}</b> tie must be finished by <b>${esc(when(dl))}</b>.`); }
  lines.push("", `${APP}/#t=${t.id}`);
  return lines.join("\n");
}

async function sendView(chat: number, pid: string, view: "results" | "standings" | "deadlines") {
  const nm = await names();
  const ts = await playerTournaments(pid, { open: view === "deadlines" });
  if (!ts.length) return say(chat, "You're not in a tournament right now. Register for the next one in the app and it will show up here.", menuKeyboard());
  for (const t of ts) await say(chat, view === "results" ? resultsText(t, pid, nm) : view === "standings" ? standingsText(t, pid, nm) : deadlinesText(t, pid), menuKeyboard());
}

/* ---- Linking ---- */
async function linkByPhone(msg: Obj) {
  const chat = msg.chat.id, c = msg.contact;
  if (!c || c.user_id !== msg.from?.id) return say(chat, "Please share <b>your own</b> number with the button below.", contactKeyboard());
  const d = digits(c.phone_number);
  const last7 = d.slice(-7);
  const { data } = await sb.from("private_docs").select("id,data").eq("coll", "phones");
  const match = (data || []).find((r: Obj) => { const p = digits(r.data?.phone); return p && p.slice(-7) === last7; });
  if (!match) return say(chat, `Sorry, the number ending ${esc(last7.slice(-4))} isn't on the player list.\nAsk an organiser to add your number in the app, then tap /start again.`, { reply_markup: { remove_keyboard: true } });
  const nm = await names();
  await sb.from("telegram_links").delete().eq("chat_id", chat).neq("player_id", match.id);
  await sb.from("telegram_links").upsert({ player_id: match.id, chat_id: chat, tg_name: [msg.from?.first_name, msg.from?.username ? "@" + msg.from.username : ""].filter(Boolean).join(" "), linked_at: new Date().toISOString() });
  await say(chat, `✅ Linked to <b>${esc(nm[match.id] || "your player profile")}</b>.\nYou'll get your groups, fixtures and deadline reminders here.\n\nUse the buttons below to see your <b>fixtures, results, standings and deadlines</b> any time. Send /stop to unlink.`, menuKeyboard());
  await sendCurrent(chat, match.id, nm);
}
function contactKeyboard() {
  return { reply_markup: { keyboard: [[{ text: "📱 Share my phone number", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } };
}
async function sendCurrent(chat: number, pid: string, nm?: Record<string, string>) {
  nm = nm || await names();
  const texts = (await activeTournaments()).map((t) => fixturesText(t, pid, nm!)).filter(Boolean) as string[];
  if (!texts.length) return say(chat, "You have no fixtures in a live tournament right now. You'll get them here as soon as the next draw is made.", menuKeyboard());
  for (const x of texts) await say(chat, x, menuKeyboard());
}

// ---- Groups: the bot remembers the community groups it is in, so organisers can post to them. ----
const isGroup = (c: Obj) => c?.type === "group" || c?.type === "supergroup";
async function rememberGroup(c: Obj, active = true, status?: string) {
  await sb.from("telegram_groups").upsert({ chat_id: c.id, title: c.title || null, type: c.type, active, ...(status ? { bot_status: status } : {}), updated_at: new Date().toISOString() });
}
async function onGroup(u: Obj) {
  const m = u.my_chat_member;
  if (m && isGroup(m.chat)) {
    const st = m.new_chat_member?.status;
    const inGroup = st === "member" || st === "administrator" || st === "restricted";
    await rememberGroup(m.chat, inGroup, st);
    return true;
  }
  const msg = u.message;
  if (!msg || !isGroup(msg.chat)) return false;
  if (msg.migrate_to_chat_id) {
    // The group became a supergroup and has a new id.
    await sb.from("telegram_groups").update({ active: false, updated_at: new Date().toISOString() }).eq("chat_id", msg.chat.id);
    await rememberGroup({ ...msg.chat, id: msg.migrate_to_chat_id, type: "supergroup" });
    return true;
  }
  if (msg.left_chat_member?.username === BOT) { await rememberGroup(msg.chat, false, "left"); return true }
  await rememberGroup(msg.chat);
  const text = String(msg.text || "").trim();
  if (!text.startsWith("/")) return true;
  // In groups only the group's admins can use the bot; commands from anyone else are ignored.
  if (!(await isGroupAdmin(msg))) return true;
  if (new RegExp(`^/(start|help)(@${BOT})?\\b`, "i").test(text))
    await say(msg.chat.id, `MG Bot is ready in this group. Only group admins can use it here.\n\nFor your own fixtures, results and reminders, <a href="https://t.me/${BOT}?start=link">link your Telegram</a> in a private chat.`, { reply_to_message_id: msg.message_id });
  return true;
}
async function isGroupAdmin(msg: Obj): Promise<boolean> {
  if (msg.sender_chat?.id === msg.chat.id) return true; // an admin posting anonymously as the group
  if (!msg.from?.id) return false;
  const r = await tg("getChatMember", { chat_id: msg.chat.id, user_id: msg.from.id });
  return ["creator", "administrator"].includes(r?.result?.status);
}

async function onUpdate(u: Obj) {
  if (await onGroup(u)) return;
  const msg = u.message;
  if (!msg || msg.chat?.type !== "private") return;
  const chat = msg.chat.id;
  if (msg.contact) return linkByPhone(msg);
  const text = String(msg.text || "").trim();
  const { data: link } = await sb.from("telegram_links").select("player_id").eq("chat_id", chat).maybeSingle();
  if (/^\/stop\b/.test(text)) {
    await sb.from("telegram_links").delete().eq("chat_id", chat);
    return say(chat, "You're unlinked and won't get messages from this bot. Tap /start to link again.");
  }
  const is = (cmd: string, label: string) => new RegExp(`^/${cmd}\\b`, "i").test(text) || text === label || text.toLowerCase() === cmd;
  if (link && is("fixtures", MENU.fixtures)) return sendCurrent(chat, link.player_id);
  if (link && is("results", MENU.results)) return sendView(chat, link.player_id, "results");
  if (link && is("standings", MENU.standings)) return sendView(chat, link.player_id, "standings");
  if (link && (is("deadlines", MENU.deadlines) || /^\/schedule\b/.test(text))) return sendView(chat, link.player_id, "deadlines");
  if (/^\/deadline\b/.test(text) && link) {
    const nm = await names();
    const texts = (await activeTournaments()).map((t) => deadlineText(t, link.player_id, nm, "now")).filter(Boolean) as string[];
    if (!texts.length) return say(chat, "✅ You have no group-stage matches left to play before a deadline right now.");
    for (const x of texts) await say(chat, x);
    return;
  }
  if (link) {
    const nm = await names();
    return say(chat, `You're linked as <b>${esc(nm[link.player_id] || "a player")}</b>.\n\nTap a button below, or send:\n/fixtures – your fixtures\n/results – your results\n/standings – your group table\n/deadlines – every deadline\n/deadline – matches left before the group deadline\n/stop – unlink this Telegram`, menuKeyboard());
  }
  return say(chat, "👋 Welcome to <b>MG eFootball</b>.\n\nTap the button below to share your phone number. It's matched with the number the organisers have for you, so your groups, fixtures and deadline reminders come straight here.", contactKeyboard());
}

/* ---- Sending to a tournament's players ---- */
async function linksFor(pids: string[]) {
  const { data } = await sb.from("telegram_links").select("player_id,chat_id").in("player_id", pids.length ? pids : ["-"]);
  return new Map((data || []).map((r: Obj) => [r.player_id, r.chat_id]));
}
async function sendTournament(t: Obj, only?: (pid: string) => string | null, onlyPids?: string[]) {
  const nm = await names();
  const pids = (t.registrations || []).map((r: Obj) => r.playerId).filter((p: string) => !onlyPids || onlyPids.includes(p));
  const links = await linksFor(pids);
  let sent = 0, failed = 0, skipped = 0;
  for (const pid of pids) {
    const chat = links.get(pid);
    if (!chat) continue;
    const text = only ? only(pid) : fixturesText(t, pid, nm);
    if (!text) { skipped++; continue; }
    const r = await say(chat, text);
    if (r?.ok) sent++;
    else { failed++; if (r?.error_code === 403) await sb.from("telegram_links").delete().eq("chat_id", chat); }
    await new Promise((res) => setTimeout(res, 40));
  }
  return { sent, failed, skipped, linked: [...links.keys()].length, total: pids.length };
}

async function isOrganiser(req: Request) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const user = createClient(URL_, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
  const { data } = await user.rpc("is_organiser");
  return data === true;
}

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const s = await secrets();
    // Telegram webhook
    if (req.headers.get("x-telegram-bot-api-secret-token")) {
      if (req.headers.get("x-telegram-bot-api-secret-token") !== s.telegram_webhook_secret) return new Response("forbidden", { status: 403 });
      await onUpdate(await req.json());
      return new Response("ok");
    }
    const body = await req.json().catch(() => ({}));
    const internal = req.headers.get("x-hook-secret") === s.hook_secret;
    if (!internal && !(await isOrganiser(req))) return json({ error: "Organisers only" }, 403);

    if (body.action === "setup" && internal) {
      const r = await tg("setWebhook", { url: `${URL_}/functions/v1/telegram`, secret_token: s.telegram_webhook_secret, allowed_updates: ["message", "my_chat_member"], drop_pending_updates: true });
      await tg("setMyCommands", { commands: COMMANDS });
      return json(r);
    }
    // Post a message from MG Bot to the community group(s). Organisers or the server only.
    if (body.action === "groups") {
      const { data } = await sb.from("telegram_groups").select("chat_id,title,type,active,bot_status,updated_at").order("updated_at", { ascending: false });
      return json({ groups: data || [] });
    }
    if (body.action === "group_send") {
      const text = String(body.text || "").trim();
      if (!text || text.length > 4000) return json({ error: "Write a message (up to 4000 characters)" }, 400);
      let q = sb.from("telegram_groups").select("chat_id,title").eq("active", true);
      if (body.chat_id) q = q.eq("chat_id", body.chat_id);
      const { data: groups } = await q;
      if (!groups?.length) return json({ error: "MG Bot isn't in a group it knows yet. Type /start@MGefootballbot in the group once." }, 404);
      const sent: Obj[] = [];
      for (const g of groups) {
        const r = await tg("sendMessage", { chat_id: g.chat_id, text: body.html ? text : esc(text), parse_mode: "HTML", disable_web_page_preview: !body.preview });
        sent.push({ title: g.title, ok: !!r?.ok, error: r?.ok ? undefined : r?.description });
        if (!r?.ok && (r?.error_code === 403 || /kicked|not a member|chat not found/i.test(r?.description || ""))) await rememberGroup({ id: g.chat_id, title: g.title }, false, "gone");
      }
      return json({ sent });
    }
    if (body.action === "info") {
      const { count } = await sb.from("telegram_links").select("player_id", { count: "exact", head: true });
      return json({ bot: BOT, link: `https://t.me/${BOT}?start=link`, linked: count || 0 });
    }
    const t = body.tid ? await tournament(body.tid) : null;
    if (!t) return json({ error: "Tournament not found" }, 404);

    if (body.action === "texts") {
      const nm = await names();
      const pids = (t.registrations || []).map((r: Obj) => r.playerId);
      const links = await linksFor(pids);
      return json({ players: pids.map((pid: string) => ({ pid, linked: links.has(pid), text: fixturesText(t, pid, nm, false) })) });
    }
    if (body.action === "deadline") {
      const nm = await names();
      if (body.preview) {
        const pids = (t.registrations || []).map((r: Obj) => r.playerId);
        const links = await linksFor(pids);
        return json({ players: pids.map((pid: string) => ({ pid, linked: links.has(pid), text: deadlineText(t, pid, nm, "now", false) })) });
      }
      return json(await sendTournament(t, (pid) => deadlineText(t, pid, nm, "now")));
    }
    if (body.action === "ko_brief") {
      if (!t.knockoutDrawn || !koFirstRound(t).length) return json({ error: "The knockout draw hasn't been made yet" }, 400);
      const nm = await names();
      const q = koQualifiers(t);
      const textFor = (pid: string, html = true) => (q.has(pid) ? koBriefText(t, pid, nm, html) : thanksText(t, pid, nm, html));
      if (body.preview) {
        const pids = (t.registrations || []).map((r: Obj) => r.playerId);
        const links = await linksFor(pids);
        return json({ players: pids.map((pid: string) => ({ pid, qualified: q.has(pid), linked: links.has(pid), text: textFor(pid, false) })) });
      }
      const onlyPids = body.group === "qualified" ? [...q] : body.group === "out" ? (t.registrations || []).map((r: Obj) => r.playerId).filter((p: string) => !q.has(p)) : undefined;
      return json(await sendTournament(t, (pid) => textFor(pid), onlyPids));
    }
    if (body.action === "ko_remind") {
      // Players whose current knockout tie isn't decided yet.
      const nm = await names();
      const open = currentKoRound(t);
      const map = new Map<string, Obj>(); open.forEach((m: Obj) => { map.set(m.team1, m); map.set(m.team2, m); });
      if (body.preview) return json({ players: [...map.keys()].map((pid) => ({ pid, name: nm[pid], text: koRemindText(t, map.get(pid)!, pid, nm) })) });
      return json(await sendTournament(t, (pid) => (map.has(pid) ? koRemindText(t, map.get(pid)!, pid, nm) : null), [...map.keys()]));
    }
    if (body.action === "eliminated") {
      // Certificate of participation with tournament stats for players knocked out of the knockout stage.
      // body.pids: who to send to; without it, everyone already eliminated. cert_log makes it once per player.
      const nm = await names();
      const losers = new Set<string>(knockedOut(t));
      const targets: string[] = (Array.isArray(body.pids) ? body.pids : [...losers]).filter((p: string) => losers.has(p));
      const { data: done } = await sb.from("cert_log").select("pid").eq("tid", t.id);
      const already = new Set((done || []).map((r: Obj) => r.pid));
      const todo = targets.filter((p) => !already.has(p));
      const links = await linksFor(todo);
      if (body.list) return json({ pending: todo.filter((p) => links.has(p)), notLinked: todo.filter((p) => !links.has(p)), alreadySent: targets.filter((p) => already.has(p)) });
      const short = (v: unknown) => { const ms = deadlineMs(v); return Number.isFinite(ms) ? new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ }) : ""; };
      const startD = short(t.startDateTime || t.date);
      const make = (pid: string) => { const r = playerRecord(t, pid), stage = stageReached(t, pid); return certificatePdf({
          player: nm[pid] || "Player", tournament: t.name || "Tournament",
          dates: [startD, short(new Date().toISOString())].filter(Boolean).join(" – ") + (t.game ? ` · ${t.game}` : ""),
          detail: "", issued: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: TZ }),
          logoUrl: typeof t.logo === "string" && t.logo.startsWith("http") ? t.logo : undefined,
          appIconUrl: `${URL_}/functions/v1/app-icon?s=192`,
          stats: [
            { label: "Reached", value: stage }, { label: "Played", value: String(r.p) }, { label: "Won", value: String(r.w) }, { label: "Drawn", value: String(r.d) },
            { label: "Lost", value: String(r.l) }, { label: "Goals for", value: String(r.gf) }, { label: "Goals against", value: String(r.ga) },
          ],
        }); };
      if (body.preview) {
        // One sample certificate (base64), for checking the layout; nothing is sent or logged.
        const pid = (Array.isArray(body.pids) && body.pids[0]) || [...losers][0];
        if (!pid) return json({ error: "Nobody has been eliminated yet" }, 400);
        const u = await make(pid); let b = ""; for (let i = 0; i < u.length; i += 0x8000) b += String.fromCharCode(...u.subarray(i, i + 0x8000));
        return json({ pid, record: playerRecord(t, pid), stage: stageReached(t, pid), pdf: btoa(b) });
      }
      let sent = 0, failed = 0;
      // One certificate per call keeps within the server's CPU budget; callers send one pid at a time.
      for (const pid of todo.slice(0, 1)) {
        const chat = links.get(pid); if (!chat) continue;
        const r = playerRecord(t, pid), stage = stageReached(t, pid);
        const pdf = await make(pid);
        const fd = new FormData();
        fd.append("chat_id", String(chat));
        fd.append("caption", [
          `🎖️ <b>Certificate of Participation</b>`, `🏆 ${esc(t.name)}`, "",
          `Thank you for taking part, <b>${esc(nm[pid] || "player")}</b>! ${/place$/.test(stage) ? `You finished in <b>${esc(stage)}</b>` : `You reached the <b>${esc(stage)}</b>`} — well played.`,
          `Your record: ${r.p} played · ${r.w}W ${r.d}D ${r.l}L · ${r.gf}–${r.ga} goals.`, "",
          `We hope to see you in the next tournament too. More great news and opportunities are coming!`, "",
          `<b>— From Team MG</b>`,
        ].join("\n"));
        fd.append("parse_mode", "HTML");
        fd.append("document", new Blob([pdf], { type: "application/pdf" }), `Certificate_${String(nm[pid] || "Player").replace(/[^A-Za-z0-9]+/g, "_")}.pdf`);
        const res = await fetch(`https://api.telegram.org/bot${s.telegram_token}/sendDocument`, { method: "POST", body: fd }).then((x) => x.json()).catch(() => ({ ok: false }));
        if (res?.ok) { sent++; await sb.from("cert_log").upsert({ tid: t.id, pid, sent_at: new Date().toISOString() }); }
        else { failed++; console.error("elim cert failed", pid, JSON.stringify(res)); }
      }
      return json({ sent, failed, remaining: Math.max(0, todo.filter((p) => links.has(p)).length - sent) });
    }
    if (body.action === "certs") {
      // Certificates of participation for everyone who did not reach the knockout stage.
      if (!t.knockoutDrawn || !koFirstRound(t).length) return json({ error: "The knockout draw hasn't been made yet" }, 400);
      const nm = await names();
      const q = koQualifiers(t);
      const out = (t.registrations || []).map((r: Obj) => r.playerId).filter((p: string) => !q.has(p));
      const short = (v: unknown) => { const ms = deadlineMs(v); return Number.isFinite(ms) ? new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ }) : ""; };
      const start = short(t.startDateTime || t.date), end = short(t.groupDeadline);
      const nGroups = (t.groupData || []).length;
      const make = (pid: string) => certificatePdf({
        player: nm[pid] || "Player",
        tournament: t.name || "Tournament",
        dates: [start, end].filter(Boolean).join(" – ") + (t.game ? ` · ${t.game}` : ""),
        detail: `Group stage${nGroups ? ` · ${nGroups} groups` : ""} · ${(t.registrations || []).length} players`,
        issued: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: TZ }),
        logoUrl: typeof t.logo === "string" && t.logo.startsWith("http") ? t.logo : undefined,
        appIconUrl: `${URL_}/functions/v1/app-icon?s=192`,
      });
      const fileName = (pid: string) => `Certificate_${String(nm[pid] || "Player").replace(/[^A-Za-z0-9]+/g, "_")}.pdf`;
      const b64 = (u: Uint8Array) => { let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
      if (body.preview) {
        const pids: string[] = body.pid ? [body.pid] : out;
        const files = [];
        for (const pid of pids) files.push({ pid, name: fileName(pid), pdf: b64(await make(pid)) });
        return json({ files });
      }
      // Sending is one player per call (PDF building is CPU-heavy); cert_log keeps it to one certificate each.
      const targets: string[] = body.pid ? out.filter((p: string) => p === body.pid) : out;
      const { data: done } = await sb.from("cert_log").select("pid").eq("tid", t.id);
      const already = new Set((done || []).map((r: Obj) => r.pid));
      const links = await linksFor(targets);
      if (body.list) return json({ pending: targets.filter((p) => links.has(p) && !already.has(p)), sent: [...already], notLinked: targets.filter((p) => !links.has(p)) });
      let sent = 0, failed = 0, skipped = 0;
      for (const pid of targets) {
        const chat = links.get(pid); if (!chat) continue;
        if (already.has(pid)) { skipped++; continue; }
        const fd = new FormData();
        fd.append("chat_id", String(chat));
        fd.append("caption", `🎖️ <b>Certificate of Participation</b>\n${esc(t.name)}\n\nThank you for taking part, ${esc(nm[pid] || "player")}! We hope to see you in the next tournament.\n<b>— From Team MG</b>`);
        fd.append("parse_mode", "HTML");
        fd.append("document", new Blob([await make(pid)], { type: "application/pdf" }), fileName(pid));
        const r = await fetch(`https://api.telegram.org/bot${s.telegram_token}/sendDocument`, { method: "POST", body: fd }).then((x) => x.json()).catch(() => ({ ok: false }));
        if (r?.ok) { sent++; await sb.from("cert_log").upsert({ tid: t.id, pid, sent_at: new Date().toISOString() }); }
        else { failed++; console.error("cert send failed", pid, JSON.stringify(r)); }
        await new Promise((res) => setTimeout(res, 60));
      }
      return json({ sent, failed, skipped, linked: links.size, total: targets.length });
    }
    if (body.action === "send" || body.action === "auto") return json(await sendTournament(t, undefined, Array.isArray(body.pids) ? body.pids : undefined));
    if (body.action === "remind" && internal) {
      // body.left: { [playerId]: matches still to play } for the stage whose deadline is near.
      if (!body.round) { const nm = await names(); return json(await sendTournament(t, (pid) => deadlineText(t, pid, nm, "auto"))); }
      const left: Obj = body.left || {};
      const label = body.round ? `${body.round}` : t.format === "league" ? "League" : "Group stage";
      return json(await sendTournament(t, (pid) => left[pid] ? `⏰ <b>2 hours left</b> · ${esc(t.name)}\n${esc(label)} deadline is <b>${esc(body.clock || "")}</b>.\nYou still have <b>${left[pid]}</b> match${left[pid] > 1 ? "es" : ""} to play.${body.round ? "" : " Unplayed matches count as 0-0 draws."}\n${APP}/#t=${t.id}` : null));
    }
    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: "Server error" }, 500);
  }
});

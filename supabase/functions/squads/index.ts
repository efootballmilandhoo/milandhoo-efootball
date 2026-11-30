// Tournament self-registration with a squad screenshot.
//
// Players (no login):  POST {action:"status"|"check"|"code"} JSON, and POST multipart "submit".
//   A player proves who they are with a 6-digit code the Telegram bot sends to the chat linked to
//   their profile (linked by phone number through the bot). Only then is the screenshot accepted.
// Organisers (Supabase login, checked with is_organiser()): list, remove, Google Drive setup.
// Google Drive: OAuth (scope drive.file) for the community's own Google account. Tokens live in
//   app_secrets and never reach the browser. Files go to "Player Squads/<Tournament>/<Player>.<ext>".
//
// A registration only succeeds when the screenshot is stored, uploaded to Drive (file id returned
// and size checked) and the database row and the tournament's public list are both written.
// Any failure undoes the uploads it made, so nothing is left half-saved.

import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const SR = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const sb = createClient(URL_, SR, { auth: { persistSession: false } });
const APP_URL = "https://milandhoo-efootball.vercel.app/";
const BUCKET = "media";
const MAX_BYTES = 10 * 1024 * 1024, MIN_BYTES = 2 * 1024;
const CODE_TTL_MIN = 10, CODE_MAX_ATTEMPTS = 5, CODE_RESEND_SEC = 45, CODE_MAX_PER_HOUR = 5;
const ROOT_FOLDER = "Player Squads";
const REDIRECT = `${URL_}/functions/v1/squads?drive_callback=1`;

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const fail = (error: string, status = 400, extra: Record<string, unknown> = {}) => json({ ok: false, error, ...extra }, status);
const esc = (s: unknown) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));

// ---------- secrets ----------
async function secrets(): Promise<Record<string, string>> {
  const { data, error } = await sb.from("app_secrets").select("name,value");
  if (error) throw new Error("secrets: " + error.message);
  return Object.fromEntries((data || []).map((r: any) => [r.name, r.value]));
}
async function setSecret(name: string, value: string | null) {
  if (value === null) { await sb.from("app_secrets").delete().eq("name", name); return }
  const { error } = await sb.from("app_secrets").upsert({ name, value });
  if (error) throw new Error("save secret: " + error.message);
}

// ---------- auth ----------
async function isOrganiser(req: Request) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const user = createClient(URL_, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
  const { data } = await user.rpc("is_organiser");
  return data === true;
}

// ---------- data ----------
async function getDoc(coll: string, id: string) {
  if (!id || typeof id !== "string" || id.length > 80) return null;
  const { data } = await sb.from("docs").select("data").eq("coll", coll).eq("id", id).maybeSingle();
  return data?.data || null;
}
// Deadlines are entered in Maldives time (UTC+5) without a zone.
function localTs(s: string) { if (!s) return null; const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : (s.length === 10 ? s + "T23:59" : s) + ":00+05:00"); return isNaN(+d) ? null : d }
function closedReason(t: any): string | null {
  if (!t) return "This tournament doesn't exist.";
  if (t.friendly) return "Friendlies don't take registrations.";
  if (!t.selfReg) return "Registration is not open for this tournament.";
  if (t.status !== "open") return t.status === "draft" ? "Registration has not opened yet." : "Registration for this tournament has closed.";
  const dl = localTs(t.regDeadline || "");
  if (dl && Date.now() > +dl) return "The registration deadline has passed.";
  return null;
}
const inDoc = (t: any, pid: string) => (t.registrations || []).some((r: any) => r.playerId === pid);
async function regRow(tid: string, pid: string) {
  const { data } = await sb.from("tournament_registrations").select("*").eq("tournament_id", tid).eq("player_id", pid).maybeSingle();
  return data;
}
async function tgLink(pid: string) {
  const { data } = await sb.from("telegram_links").select("chat_id,tg_name").eq("player_id", pid).limit(1).maybeSingle();
  return data;
}
const maskName = (n: string) => !n ? "" : n.length <= 3 ? n[0] + "••" : n.slice(0, 2) + "•".repeat(Math.min(4, n.length - 3)) + n.slice(-1);

// ---------- codes ----------
async function sha(s: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("") }
const codeHash = async (code: string, tid: string, pid: string, salt: string) => sha(`${code}|${tid}|${pid}|${salt}`);
function newCode() { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(a[0] % 1000000).padStart(6, "0") }

// ---------- files ----------
function sniff(b: Uint8Array): { mime: string; ext: string } | null {
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { mime: "image/png", ext: "png" };
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (b.length > 12 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return { mime: "image/webp", ext: "webp" };
  return null;
}
const safeName = (s: string) => String(s || "").replace(/[\/\\:*?"<>|\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 90) || "Player";
const publicUrl = (path: string) => `${URL_}/storage/v1/object/public/${BUCKET}/${path}`;

// ---------- Google Drive ----------
let tokenCache: { token: string; exp: number } | null = null;
async function driveToken(s: Record<string, string>) {
  if (tokenCache && tokenCache.exp > Date.now() + 60000) return tokenCache.token;
  if (!s.google_client_id || !s.google_client_secret || !s.google_refresh_token) throw new DriveError("Google Drive is not connected");
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: s.google_client_id, client_secret: s.google_client_secret, refresh_token: s.google_refresh_token, grant_type: "refresh_token" }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new DriveError(j.error === "invalid_grant" ? "Google Drive access has expired. An organiser needs to reconnect it." : "Couldn't reach Google Drive");
  tokenCache = { token: j.access_token, exp: Date.now() + (j.expires_in || 3000) * 1000 };
  return tokenCache.token;
}
class DriveError extends Error {}
async function drive(s: Record<string, string>, path: string, init: RequestInit = {}, upload = false) {
  const tok = await driveToken(s);
  const r = await fetch(`https://www.googleapis.com/${upload ? "upload/" : ""}drive/v3/${path}`, { ...init, headers: { ...(init.headers || {}), Authorization: `Bearer ${tok}` } });
  if (r.status === 204) return {};
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new DriveError(`Google Drive error (${r.status}): ${j?.error?.message || "request failed"}`); (e as any).status = r.status; throw e }
  return j;
}
const q = (s: string) => s.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
async function findFolder(s: Record<string, string>, name: string, parent?: string) {
  const query = `name='${q(name)}' and mimeType='application/vnd.google-apps.folder' and trashed=false` + (parent ? ` and '${parent}' in parents` : "");
  const j = await drive(s, `files?q=${encodeURIComponent(query)}&fields=files(id,name)&pageSize=5&spaces=drive`);
  return j.files?.[0]?.id || null;
}
async function makeFolder(s: Record<string, string>, name: string, parent?: string) {
  const j = await drive(s, "files?fields=id", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, mimeType: "application/vnd.google-apps.folder", ...(parent ? { parents: [parent] } : {}) }) });
  if (!j.id) throw new DriveError("Couldn't create the Drive folder");
  return j.id as string;
}
async function rootFolder(s: Record<string, string>) {
  if (s.drive_folder_id) {
    try { const f = await drive(s, `files/${s.drive_folder_id}?fields=id,trashed`); if (f.id && !f.trashed) return f.id as string } catch (e) { if ((e as any).status !== 404) throw e }
  }
  const id = (await findFolder(s, ROOT_FOLDER)) || (await makeFolder(s, ROOT_FOLDER));
  await setSecret("drive_folder_id", id);
  return id;
}
async function tournamentFolder(s: Record<string, string>, t: any, tid: string) {
  const root = await rootFolder(s);
  const name = safeName(t.name || tid);
  return (await findFolder(s, name, root)) || (await makeFolder(s, name, root));
}
function multipartBody(meta: unknown, bytes: Uint8Array, mime: string) {
  const boundary = "mgsq" + crypto.randomUUID().replace(/-/g, "");
  const enc = new TextEncoder();
  const head = enc.encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`);
  const tail = enc.encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(head.length + bytes.length + tail.length);
  body.set(head, 0); body.set(bytes, head.length); body.set(tail, head.length + bytes.length);
  return { body, type: `multipart/related; boundary=${boundary}` };
}
async function driveUpload(s: Record<string, string>, opts: { folder: string; name: string; bytes: Uint8Array; mime: string; replaceId?: string }) {
  const meta = opts.replaceId ? { name: opts.name } : { name: opts.name, parents: [opts.folder] };
  const { body, type } = multipartBody(meta, opts.bytes, opts.mime);
  const j = opts.replaceId
    ? await drive(s, `files/${opts.replaceId}?uploadType=multipart&fields=id,name,size,mimeType`, { method: "PATCH", headers: { "Content-Type": type }, body }, true)
    : await drive(s, `files?uploadType=multipart&fields=id,name,size,mimeType`, { method: "POST", headers: { "Content-Type": type }, body }, true);
  // Verify the upload really landed: an id and the exact size.
  if (!j.id || Number(j.size) !== opts.bytes.length) throw new DriveError("Google Drive didn't confirm the upload");
  return j as { id: string; name: string };
}
async function driveDelete(s: Record<string, string>, id: string) {
  try { await drive(s, `files/${id}`, { method: "DELETE" }) } catch (e) { if ((e as any).status !== 404) throw e }
}
async function driveReady(s: Record<string, string>) { return !!(s.google_client_id && s.google_client_secret && s.google_refresh_token) }

// ---------- Telegram ----------
async function sendTg(s: Record<string, string>, chat: number, text: string) {
  const r = await fetch(`https://api.telegram.org/bot${s.telegram_token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML" }) });
  const j = await r.json().catch(() => ({}));
  return !!j.ok;
}

// ---------- player actions ----------
async function check(body: any, s: Record<string, string>) {
  const { tid, pid } = body;
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t);
  if (why) return fail(why, 409, { code: "closed" });
  if (!(await driveReady(s))) return fail("Registration isn't ready yet. Please try again a little later.", 503, { code: "drive" });
  const p = await getDoc("players", pid);
  if (!p) return fail("That player profile doesn't exist.", 404, { code: "no_player" });
  const row = await regRow(tid, pid);
  const registered = inDoc(t, pid);
  if (registered && !row) return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" });
  const link = await tgLink(pid);
  return json({ ok: true, player: p.name, registered: registered && !!row, linked: !!link, tg: link ? maskName(link.tg_name || "") : "", bot: "https://t.me/MGefootballbot?start=link" });
}

async function sendCode(body: any, s: Record<string, string>) {
  const { tid, pid } = body;
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t); if (why) return fail(why, 409, { code: "closed" });
  const p = await getDoc("players", pid); if (!p) return fail("That player profile doesn't exist.", 404, { code: "no_player" });
  if (inDoc(t, pid) && !(await regRow(tid, pid))) return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" });
  const link = await tgLink(pid);
  if (!link) return fail("This profile isn't linked to Telegram yet.", 409, { code: "not_linked" });
  const { data: prev } = await sb.from("registration_codes").select("*").eq("tournament_id", tid).eq("player_id", pid).maybeSingle();
  const now = Date.now();
  let sends = 1, hourStart = new Date(now).toISOString();
  if (prev) {
    const wait = CODE_RESEND_SEC - Math.floor((now - +new Date(prev.sent_at)) / 1000);
    if (wait > 0) return fail(`Please wait ${wait}s before asking for a new code.`, 429, { code: "wait", wait });
    if (now - +new Date(prev.hour_start) < 3600_000) { sends = prev.sends_hour + 1; hourStart = prev.hour_start }
    if (sends > CODE_MAX_PER_HOUR) return fail("Too many codes asked for. Please try again in an hour.", 429, { code: "limit" });
  }
  const code = newCode();
  const ok = await sendTg(s, link.chat_id, `🔐 Your code to register for <b>${esc(t.name)}</b>:\n\n<code>${code}</code>\n\nIt expires in ${CODE_TTL_MIN} minutes. If you didn't ask for this, ignore this message.`);
  if (!ok) return fail("Couldn't send the code on Telegram. Open the bot and tap Start, then try again.", 502, { code: "tg_send" });
  const { error } = await sb.from("registration_codes").upsert({ tournament_id: tid, player_id: pid, code_hash: await codeHash(code, tid, pid, s.hook_secret), expires_at: new Date(now + CODE_TTL_MIN * 60000).toISOString(), attempts: 0, sent_at: new Date(now).toISOString(), sends_hour: sends, hour_start: hourStart });
  if (error) return fail("Couldn't save the code. Please try again.", 500);
  return json({ ok: true, sent: true, tg: maskName(link.tg_name || "") });
}

async function verifyCode(tid: string, pid: string, code: string, s: Record<string, string>) {
  const { data: c } = await sb.from("registration_codes").select("*").eq("tournament_id", tid).eq("player_id", pid).maybeSingle();
  if (!c) return "Ask for a code first.";
  if (Date.now() > +new Date(c.expires_at)) return "This code has expired. Ask for a new one.";
  if (c.attempts >= CODE_MAX_ATTEMPTS) return "Too many wrong codes. Ask for a new one.";
  if (!/^\d{6}$/.test(code) || (await codeHash(code, tid, pid, s.hook_secret)) !== c.code_hash) {
    await sb.from("registration_codes").update({ attempts: c.attempts + 1 }).eq("tournament_id", tid).eq("player_id", pid);
    return c.attempts + 1 >= CODE_MAX_ATTEMPTS ? "Too many wrong codes. Ask for a new one." : "That code isn't right. Check the Telegram message and try again.";
  }
  return null;
}

async function verifyOnly(body: any, s: Record<string, string>) {
  const { tid, pid, code } = body;
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t); if (why) return fail(why, 409, { code: "closed" });
  const bad = await verifyCode(tid, pid, String(code || ""), s);
  return bad ? fail(bad, 403, { code: "bad_code" }) : json({ ok: true });
}

async function submit(req: Request, s: Record<string, string>) {
  let form: FormData;
  try { form = await req.formData() } catch { return fail("The upload didn't arrive. Check your connection and try again.", 400, { code: "upload" }) }
  const tid = String(form.get("tid") || ""), pid = String(form.get("pid") || ""), code = String(form.get("code") || "");
  const file = form.get("file");
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t); if (why) return fail(why, 409, { code: "closed" });
  if (!(await driveReady(s))) return fail("Registration isn't ready yet. Please try again a little later.", 503, { code: "drive" });
  const p = await getDoc("players", pid); if (!p) return fail("That player profile doesn't exist.", 404, { code: "no_player" });
  if (!(file instanceof File)) return fail("Add your squad screenshot first.", 400, { code: "no_file" });
  if (file.size > MAX_BYTES) return fail("That image is too big. The limit is 10 MB.", 413, { code: "too_big" });
  if (file.size < MIN_BYTES) return fail("That file is too small to be a screenshot.", 400, { code: "too_small" });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = sniff(bytes);
  if (!kind) return fail("Only PNG, JPG or WEBP images can be uploaded.", 415, { code: "type" });
  const bad = await verifyCode(tid, pid, code, s); if (bad) return fail(bad, 403, { code: "bad_code" });

  const old = await regRow(tid, pid);
  const registered = inDoc(t, pid);
  if (registered && !old) return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" });
  const replace = !!(old && registered);         // update the existing screenshot
  const stale = !!(old && !registered);           // removed by an organiser outside this flow: start fresh

  const path = `squads/${tid}/${pid}-${crypto.randomUUID().slice(0, 12)}.${kind.ext}`;
  const driveName = `${safeName(p.name)}.${kind.ext}`;
  let stored = false, driveNew: string | null = null;
  const undo = async () => {
    if (stored) await sb.storage.from(BUCKET).remove([path]).catch(() => {});
    if (driveNew) await driveDelete(s, driveNew).catch(() => {});
  };
  try {
    const up = await sb.storage.from(BUCKET).upload(path, bytes, { contentType: kind.mime, upsert: false, cacheControl: "31536000" });
    if (up.error) throw new Error("storage: " + up.error.message);
    stored = true;

    if (stale) {
      await driveDelete(s, old.drive_file_id).catch(() => {});
      await sb.storage.from(BUCKET).remove([old.image_path]).catch(() => {});
      await sb.from("tournament_registrations").delete().eq("id", old.id);
    }
    let folder = replace ? old.drive_folder_id : await tournamentFolder(s, t, tid);
    let f;
    try { f = await driveUpload(s, { folder, name: driveName, bytes, mime: kind.mime, replaceId: replace ? old.drive_file_id : undefined }) }
    catch (e) {
      if (!(replace && (e as any).status === 404)) throw e;
      folder = await tournamentFolder(s, t, tid);            // the old Drive file was deleted by hand
      f = await driveUpload(s, { folder, name: driveName, bytes, mime: kind.mime });
      driveNew = f.id;
    }
    if (!replace) driveNew = f.id;

    const fields = { player_name: p.name, image_path: path, image_url: publicUrl(path), mime: kind.mime, size_bytes: bytes.length, drive_file_id: f.id, drive_file_name: f.name, drive_folder_id: folder };
    let row;
    if (replace) {
      const r = await sb.from("tournament_registrations").update(fields).eq("id", old.id).select().single();
      if (r.error) throw new Error("db: " + r.error.message);
      row = r.data;
    } else {
      const r = await sb.from("tournament_registrations").insert({ tournament_id: tid, player_id: pid, ...fields }).select().single();
      if (r.error) {
        if (r.error.code === "23505") { await undo(); return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" }) }
        throw new Error("db: " + r.error.message);
      }
      row = r.data;
    }
    const entry = { playerId: pid, date: row.created_at, self: true, squad: { url: row.image_url, at: row.updated_at } };
    const { data: okDoc, error: docErr } = await sb.rpc("reg_doc_add", { p_tid: tid, p_entry: entry });
    if (docErr || okDoc !== true) {
      if (!replace) await sb.from("tournament_registrations").delete().eq("id", row.id);
      throw new Error("doc: " + (docErr?.message || "tournament not updated"));
    }
    if (replace && old.image_path !== path) await sb.storage.from(BUCKET).remove([old.image_path]).catch(() => {});
    await sb.from("registration_codes").delete().eq("tournament_id", tid).eq("player_id", pid);
    return json({ ok: true, replaced: replace, player: p.name, image: row.image_url, driveFile: row.drive_file_name });
  } catch (e) {
    await undo();
    console.error("submit failed", tid, pid, String(e));
    if (e instanceof DriveError) return fail(`Your screenshot couldn't be saved to Google Drive, so you're not registered yet. ${e.message.includes("connected") || e.message.includes("expired") ? "An organiser has been asked to fix it." : "Please try again."}`, 502, { code: "drive_upload" });
    return fail("Something went wrong saving your registration, so you're not registered yet. Please try again.", 500, { code: "server" });
  }
}

// ---------- organiser actions ----------
async function list(body: any) {
  const { data, error } = await sb.from("tournament_registrations").select("*").eq("tournament_id", body.tid).order("created_at");
  if (error) return fail(error.message, 500);
  return json({ ok: true, rows: (data || []).map((r: any) => ({ ...r, drive_url: `https://drive.google.com/file/d/${r.drive_file_id}/view` })) });
}
async function remove(body: any, s: Record<string, string>) {
  const { tid, pid } = body;
  const row = await regRow(tid, pid);
  if (row) {
    try { if (await driveReady(s)) await driveDelete(s, row.drive_file_id) } catch (e) { return fail("Couldn't delete the screenshot from Google Drive: " + (e as Error).message, 502) }
    await sb.storage.from(BUCKET).remove([row.image_path]).catch(() => {});
    const d = await sb.from("tournament_registrations").delete().eq("id", row.id);
    if (d.error) return fail(d.error.message, 500);
  }
  const { error } = await sb.rpc("reg_doc_remove", { p_tid: tid, p_pid: pid });
  if (error) return fail(error.message, 500);
  return json({ ok: true, hadRow: !!row });
}
async function driveStatus(s: Record<string, string>) {
  let folderOk = false, error = "";
  let folderId = "";
  if (await driveReady(s)) { try { folderId = await rootFolder(await secrets()); folderOk = true } catch (e) { error = (e as Error).message } }
  return json({ ok: true, configured: !!(s.google_client_id && s.google_client_secret), connected: !!s.google_refresh_token, working: folderOk, email: s.google_account || "", clientId: s.google_client_id || "", redirectUri: REDIRECT, folderUrl: folderId ? `https://drive.google.com/drive/folders/${folderId}` : "", error });
}
// Uploads a small image to "Player Squads", checks it arrived, then deletes it.
async function driveTest(s: Record<string, string>) {
  if (!(await driveReady(s))) return fail("Google Drive is not connected.", 409);
  try {
    const root = await rootFolder(s);
    const bytes = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
    const f = await driveUpload(s, { folder: root, name: "connection test (safe to delete).png", bytes, mime: "image/png" });
    await driveDelete(s, f.id);
    return json({ ok: true });
  } catch (e) { return fail((e as Error).message, 502) }
}
async function driveConfig(body: any) {
  const id = String(body.client_id || "").trim(), secret = String(body.client_secret || "").trim();
  if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(id)) return fail("That Client ID doesn't look right. It ends with .apps.googleusercontent.com");
  if (secret.length < 10 || /\s/.test(secret)) return fail("That Client secret doesn't look right.");
  await setSecret("google_client_id", id); await setSecret("google_client_secret", secret);
  tokenCache = null;
  return json({ ok: true });
}
async function driveAuth(s: Record<string, string>) {
  if (!s.google_client_id) return fail("Save the Client ID and secret first.");
  const state = crypto.randomUUID();
  await setSecret("drive_oauth_state", `${state}|${Date.now() + 15 * 60000}`);
  const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  u.search = new URLSearchParams({ client_id: s.google_client_id, redirect_uri: REDIRECT, response_type: "code", scope: "https://www.googleapis.com/auth/drive.file openid email", access_type: "offline", prompt: "consent", state }).toString();
  return json({ ok: true, url: u.toString() });
}
function page(title: string, msg: string, good: boolean) {
  return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1220;color:#e8eefc;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif">
<div style="max-width:420px;margin:24px;padding:28px;border-radius:20px;background:#121b2e;border:1px solid #243150;text-align:center">
<div style="width:56px;height:56px;margin:0 auto 14px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:${good ? "#123d2a" : "#3d1620"}">${good ? "✓" : "!"}</div>
<h1 style="font-size:22px;margin:0 0 8px">${esc(title)}</h1><p style="margin:0 0 20px;color:#a9b6d3">${msg}</p>
<a href="${APP_URL}" style="display:inline-block;padding:12px 20px;border-radius:12px;background:#3b82f6;color:#fff;text-decoration:none;font-weight:700">Back to the app</a></div>`, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
async function driveCallback(url: URL) {
  const s = await secrets();
  const [state, exp] = String(s.drive_oauth_state || "").split("|");
  if (url.searchParams.get("error")) return page("Not connected", "Google Drive access was not given.", false);
  if (!state || state !== url.searchParams.get("state") || Date.now() > Number(exp)) return page("Link expired", "Start again from the Admin Panel in the app.", false);
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code: url.searchParams.get("code") || "", client_id: s.google_client_id, client_secret: s.google_client_secret, redirect_uri: REDIRECT, grant_type: "authorization_code" }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.refresh_token) return page("Not connected", `Google didn't return access (${esc(j.error_description || j.error || r.status)}). Try again from the Admin Panel.`, false);
  let email = "";
  try { email = JSON.parse(atob(String(j.id_token || "").split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).email || "" } catch { /* no email */ }
  await setSecret("google_refresh_token", j.refresh_token);
  await setSecret("google_account", email);
  await setSecret("drive_oauth_state", null);
  tokenCache = { token: j.access_token, exp: Date.now() + (j.expires_in || 3000) * 1000 };
  try { await rootFolder(await secrets()) } catch (e) { return page("Connected, but…", `Drive is connected, but the "Player Squads" folder couldn't be made: ${esc((e as Error).message)}`, false) }
  return page("Google Drive connected", `Squad screenshots will be saved in the <b>Player Squads</b> folder${email ? ` of <b>${esc(email)}</b>` : ""}.`, true);
}
async function driveDisconnect(s: Record<string, string>) {
  if (s.google_refresh_token) await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(s.google_refresh_token)}`, { method: "POST" }).catch(() => {});
  for (const n of ["google_refresh_token", "google_account", "drive_folder_id"]) await setSecret(n, null);
  tokenCache = null;
  return json({ ok: true });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const url = new URL(req.url);
  try {
    if (req.method === "GET" && url.searchParams.has("drive_callback")) return await driveCallback(url);
    if (req.method !== "POST") return fail("Method not allowed", 405);
    const s = await secrets();
    if ((req.headers.get("content-type") || "").includes("multipart/form-data")) return await submit(req, s);
    const body = await req.json().catch(() => ({}));
    switch (body.action) {
      case "status": return json({ ok: true, ready: await driveReady(s) });
      case "check": return await check(body, s);
      case "code": return await sendCode(body, s);
      case "verify": return await verifyOnly(body, s);
    }
    if (!(await isOrganiser(req))) return fail("Organisers only", 403);
    switch (body.action) {
      case "list": return await list(body);
      case "remove": return await remove(body, s);
      case "drive_status": return await driveStatus(s);
      case "drive_config": return await driveConfig(body);
      case "drive_auth": return await driveAuth(s);
      case "drive_disconnect": return await driveDisconnect(s);
      case "drive_test": return await driveTest(s);
    }
    return fail("Unknown action", 400);
  } catch (e) {
    console.error("squads", String(e));
    return fail("Something went wrong. Please try again.", 500, { code: "server" });
  }
});

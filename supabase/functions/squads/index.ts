// Tournament self-registration with a squad screenshot.
//
// Players (no login): pick their profile, confirm it's them, and attach a squad screenshot the first
// time. The screenshot is stored in the app's storage and shown publicly on their player profile;
// later registrations reuse it (or replace it if they attach a new one).
//   POST {action:"status"|"check"} JSON, and POST multipart "submit".
// Organisers (Supabase login, checked with is_organiser()): list, remove, squad_remove.
//
// A registration only succeeds when the database row, the screenshot (if attached) and the
// tournament's public list are all saved. Any failure undoes what was done, so nothing is half-saved.

import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const sb = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const BUCKET = "media";
const MAX_BYTES = 10 * 1024 * 1024, MIN_BYTES = 2 * 1024;

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const fail = (error: string, status = 400, extra: Record<string, unknown> = {}) => json({ ok: false, error, ...extra }, status);

async function isOrganiser(req: Request) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const user = createClient(URL_, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
  const { data } = await user.rpc("is_organiser");
  return data === true;
}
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
function sniff(b: Uint8Array): { mime: string; ext: string } | null {
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { mime: "image/png", ext: "png" };
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (b.length > 12 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return { mime: "image/webp", ext: "webp" };
  return null;
}
const publicUrl = (path: string) => `${URL_}/storage/v1/object/public/${BUCKET}/${path}`;
const ownPath = (sq: any) => typeof sq?.path === "string" && sq.path.startsWith("squads/") ? sq.path : null;

async function check(body: any) {
  const { tid, pid } = body;
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t); if (why) return fail(why, 409, { code: "closed" });
  const p = await getDoc("players", pid);
  if (!p) return fail("That player profile doesn't exist.", 404, { code: "no_player" });
  if (inDoc(t, pid)) return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" });
  return json({ ok: true, player: p.name, squad: p.squad?.url ? { url: p.squad.url, at: p.squad.at } : null });
}

async function submit(req: Request) {
  let form: FormData;
  try { form = await req.formData() } catch { return fail("The upload didn't arrive. Check your connection and try again.", 400, { code: "upload" }) }
  const tid = String(form.get("tid") || ""), pid = String(form.get("pid") || "");
  const file = form.get("file");
  if (form.get("confirm") !== "1") return fail("Please confirm that this player profile is yours.", 400, { code: "confirm" });
  const t = await getDoc("tournaments", tid);
  const why = closedReason(t); if (why) return fail(why, 409, { code: "closed" });
  const p = await getDoc("players", pid);
  if (!p) return fail("That player profile doesn't exist.", 404, { code: "no_player" });
  if (inDoc(t, pid)) return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" });

  let bytes: Uint8Array | null = null, kind: { mime: string; ext: string } | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_BYTES) return fail("That image is too big. The limit is 10 MB.", 413, { code: "too_big" });
    if (file.size < MIN_BYTES) return fail("That file is too small to be a screenshot.", 400, { code: "too_small" });
    bytes = new Uint8Array(await file.arrayBuffer());
    kind = sniff(bytes);
    if (!kind) return fail("Only PNG, JPG or WEBP images can be uploaded.", 415, { code: "type" });
  } else if (!p.squad?.url) return fail("Attach your squad screenshot to register.", 400, { code: "no_file" });

  const oldSquad = p.squad || null;
  const path = kind ? `squads/${pid}/${crypto.randomUUID().slice(0, 16)}.${kind.ext}` : null;
  let stored = false, rowId: string | null = null, squadSet = false;
  const undo = async () => {
    if (rowId) await sb.from("tournament_registrations").delete().eq("id", rowId);
    if (squadSet) await sb.rpc("player_set_squad", { p_pid: pid, p_squad: oldSquad });
    if (stored && path) await sb.storage.from(BUCKET).remove([path]).catch(() => {});
  };
  try {
    const now = new Date().toISOString();
    const squad = path ? { url: publicUrl(path), path, at: now } : oldSquad;
    if (path && bytes && kind) {
      const up = await sb.storage.from(BUCKET).upload(path, bytes, { contentType: kind.mime, upsert: false, cacheControl: "31536000" });
      if (up.error) throw new Error("storage: " + up.error.message);
      stored = true;
    }
    // The unique constraint makes double registrations impossible, even when two arrive at once.
    const ins = await sb.from("tournament_registrations").insert({ tournament_id: tid, player_id: pid, player_name: p.name, verified_via: "confirm",
      image_path: squad?.path || null, image_url: squad?.url || null, mime: kind?.mime || null, size_bytes: bytes?.length || null }).select("id,created_at").single();
    if (ins.error) {
      if (ins.error.code === "23505") { await undo(); return fail(`${p.name} is already registered for this tournament.`, 409, { code: "already" }) }
      throw new Error("db: " + ins.error.message);
    }
    rowId = ins.data.id;
    if (path) {
      const { data: ok, error } = await sb.rpc("player_set_squad", { p_pid: pid, p_squad: squad });
      if (error || ok !== true) throw new Error("squad: " + (error?.message || "player not updated"));
      squadSet = true;
    }
    const { data: okDoc, error: docErr } = await sb.rpc("reg_doc_add", { p_tid: tid, p_entry: { playerId: pid, date: ins.data.created_at, self: true } });
    if (docErr || okDoc !== true) throw new Error("doc: " + (docErr?.message || "tournament not updated"));
    if (path && ownPath(oldSquad) && ownPath(oldSquad) !== path) await sb.storage.from(BUCKET).remove([ownPath(oldSquad)!]).catch(() => {});
    return json({ ok: true, player: p.name, squad: squad ? { url: squad.url, at: squad.at } : null, newSquad: !!path });
  } catch (e) {
    await undo();
    console.error("submit failed", tid, pid, String(e));
    return fail("Something went wrong saving your registration, so you're not registered yet. Please try again.", 500, { code: "server" });
  }
}

async function list(body: any) {
  const { data, error } = await sb.from("tournament_registrations").select("*").eq("tournament_id", body.tid).order("created_at");
  if (error) return fail(error.message, 500);
  return json({ ok: true, rows: data || [] });
}
async function remove(body: any) {
  const { tid, pid } = body;
  const d = await sb.from("tournament_registrations").delete().eq("tournament_id", tid).eq("player_id", pid);
  if (d.error) return fail(d.error.message, 500);
  const { error } = await sb.rpc("reg_doc_remove", { p_tid: tid, p_pid: pid });
  if (error) return fail(error.message, 500);
  return json({ ok: true });
}
async function squadRemove(body: any) {
  const p = await getDoc("players", body.pid);
  if (!p) return fail("That player profile doesn't exist.", 404);
  const { error } = await sb.rpc("player_set_squad", { p_pid: body.pid, p_squad: null });
  if (error) return fail(error.message, 500);
  if (ownPath(p.squad)) await sb.storage.from(BUCKET).remove([ownPath(p.squad)!]).catch(() => {});
  return json({ ok: true });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    if (req.method !== "POST") return fail("Method not allowed", 405);
    if ((req.headers.get("content-type") || "").includes("multipart/form-data")) return await submit(req);
    const body = await req.json().catch(() => ({}));
    switch (body.action) {
      case "status": return json({ ok: true, ready: true });
      case "check": return await check(body);
    }
    if (!(await isOrganiser(req))) return fail("Organisers only", 403);
    switch (body.action) {
      case "list": return await list(body);
      case "remove": return await remove(body);
      case "squad_remove": return await squadRemove(body);
    }
    return fail("Unknown action", 400);
  } catch (e) {
    console.error("squads", String(e));
    return fail("Something went wrong. Please try again.", 500, { code: "server" });
  }
});

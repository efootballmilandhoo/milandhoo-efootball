/* =========================
   TOURNAMENT SELF-REGISTRATION + SQUAD SCREENSHOTS
   Players pick their own profile, confirm it with a 6-digit code from the Telegram bot (the bot
   links each profile to a phone number), then upload a squad screenshot. Everything is checked
   and saved by the "squads" server function: the screenshot goes to the app's storage and to the
   community's Google Drive ("Player Squads/<Tournament>/<Player>.png"), the registration to the
   database. The app only shows "Registration Successful" after the server confirms all of it.
   ========================= */
// Organiser contact for players without a profile: +960 7376040 on Telegram.
const ADMIN_TG_CONTACT = 'https://t.me/+9607376040';
const SQ_MAX_MB = 10;
const SQ_TYPES = ['image/png','image/jpeg','image/webp'];
const SQ = {ready:null, readyAt:0, flow:null, drive:null};

async function sqCall(body, organiser=false){
  const headers = {'Content-Type':'application/json', apikey:SUPABASE_KEY};
  if(organiser && AUTH.sb){ const {data:{session}} = await AUTH.sb.auth.getSession(); if(session) headers.Authorization = 'Bearer ' + session.access_token }
  let r;
  try{ r = await fetch(`${SUPABASE_URL}/functions/v1/squads`, {method:'POST', headers, body:JSON.stringify(body)}) }
  catch{ return {ok:false, error:"Couldn't connect. Check your internet and try again.", code:'network'} }
  const j = await r.json().catch(()=>null);
  return j || {ok:false, error:`The server didn't answer properly (${r.status}). Please try again.`, code:'server'};
}

/* ---------- tournament rules ---------- */
const regDeadlineMs = t => t?.regDeadline ? deadlineMsOf(t.regDeadline) : NaN;
const regDeadlinePassed = t => Number.isFinite(regDeadlineMs(t)) && Date.now() > regDeadlineMs(t);
const regEnabled = t => !!(t && !isFriendly(t) && t.selfReg);
const regOpen = t => regEnabled(t) && t.status==='open' && !regDeadlinePassed(t);
const selfRegCount = t => (t.registrations||[]).filter(r=>r.self).length;
async function squadsReady(force){
  if(!force && SQ.ready!==null && Date.now()-SQ.readyAt < 60000) return SQ.ready;
  const r = await sqCall({action:'status'});
  if(r.ok){ SQ.ready = !!r.ready; SQ.readyAt = Date.now() }
  return r.ok ? SQ.ready : null;
}

/* Banner on the tournament page (all tabs) while self-registration is on. */
function regBannerHTML(t){
  if(!regEnabled(t) || (t.status!=='open' && t.status!=='draft')) return '';
  const n = (t.registrations||[]).length, dl = t.regDeadline;
  if(t.status==='draft') return isAdmin() ? `<div class="reg-banner muted"><div class="reg-banner-ic">${ICON.users}</div><div class="reg-banner-info"><div class="reg-banner-title">Self-registration is on</div><div class="reg-banner-sub">Players can register once you set the status to Open.</div></div></div>` : '';
  if(regDeadlinePassed(t)) return `<div class="reg-banner closed"><div class="reg-banner-ic">${ICON.calendar}</div><div class="reg-banner-info"><div class="reg-banner-title">Registration closed</div><div class="reg-banner-sub">${n} player${n===1?'':'s'} registered · closed ${fmtDateTime(dl)}</div></div></div>`;
  return `<div class="reg-banner">
    <div class="reg-banner-ic">${ICON.users}</div>
    <div class="reg-banner-info"><div class="reg-banner-kicker">Registration open</div><div class="reg-banner-title">Join ${esc(t.name)}</div>
      <div class="reg-banner-sub">${n} registered${dl ? ` · closes <b>${fmtDateTime(dl)}</b>` : ''}</div></div>
    <button type="button" class="btn btn-primary reg-cta" onclick="openRegisterFlow('${t.id}')">Register for Tournament</button>
  </div>`;
}

/* ---------- tournament form fields (create + edit) ---------- */
function regSettingsHTML(prefix, t){
  if(t && isFriendly(t)) return '';
  const on = !!t?.selfReg, n = t ? selfRegCount(t) : 0;
  return `<div class="card mt-16 reg-set" style="background:var(--surface-2);padding:16px">
    <label class="reg-switch">
      <input type="checkbox" id="${prefix}_selfreg" ${on?'checked':''} onchange="document.getElementById('${prefix}_regopts').classList.toggle('hidden', !this.checked)">
      <span class="reg-switch-ui" aria-hidden="true"></span>
      <span><b>Player registration</b><span class="text-sm text-muted">Players register themselves with their profile, a Telegram code and a squad screenshot.</span></span>
    </label>
    <div id="${prefix}_regopts" class="${on?'':'hidden'}" style="margin-top:14px">
      <div class="form-group" style="margin-bottom:8px"><label class="form-label" for="${prefix}_regdl_d">Registration closes (optional)</label>${dtField(prefix+'_regdl', t?.regDeadline || '')}</div>
      <div class="text-xs text-muted">Open while the tournament status is <b>Open</b>${t ? ` · ${n} registered through the app so far` : ''}.</div>
    </div>
  </div>`;
}
function readRegSettings(prefix, t){
  const box = document.getElementById(prefix+'_selfreg'); if(!box) return;
  if(box.checked) t.selfReg = true; else delete t.selfReg;
  const dl = readDT(prefix+'_regdl');
  if(box.checked && dl) t.regDeadline = dl; else delete t.regDeadline;
}

/* ---------- player flow ---------- */
function openRegisterFlow(tid){
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(!t) return;
  if(!regOpen(t)){ toast(regDeadlinePassed(t) ? 'The registration deadline has passed' : 'Registration is not open', true); return }
  SQ.flow = {tid, step:'pick', q:'', pid:null, tg:'', code:'', file:null, preview:'', err:'', busy:false, wait:0, replace:false};
  renderRegFlow();
  squadsReady(true).then(ok=>{ if(ok===false && SQ.flow?.tid===tid && SQ.flow.step==='pick'){ SQ.flow.err = "Registration isn't ready yet. Please try again a little later."; renderRegFlow() } });
}
function regSteps(step){
  const order = ['pick','verify','upload'], i = step==='link' ? 1 : order.indexOf(step);
  return `<ol class="sq-steps" aria-label="Steps">${['Profile','Verify','Squad'].map((l,k)=>`<li class="${k<i?'done':k===i?'on':''}"><span>${k<i?'✓':k+1}</span>${l}</li>`).join('')}</ol>`;
}
function renderRegFlow(){
  const f = SQ.flow; if(!f) return;
  const t = STORE.tournaments.find(x=>x.id===f.tid); if(!t){ closeModal(); return }
  const p = f.pid ? STORE.players.find(x=>x.id===f.pid) : null;
  const err = f.err ? `<div class="sq-err" role="alert">${esc(f.err)}</div>` : '';
  let body = '', foot = '';
  if(f.step==='pick'){
    const reg = new Set((t.registrations||[]).map(r=>r.playerId));
    body = `<p class="sq-lead">Find your player profile.</p>
      <input class="form-input sq-search" id="sqQ" type="search" placeholder="Search your name" autocomplete="off" enterkeyhint="search" value="${esc(f.q)}" oninput="SQ.flow.q=this.value;sqFilter()">
      <div class="sq-list" id="sqList" role="listbox" aria-label="Player profiles">${sqListHTML(t, reg)}</div>
      <div class="sq-missing">
        <div class="sq-missing-ic">?</div>
        <div><b>Can't find your player profile?</b><span>You need a player profile to join this tournament. Contact an admin to get your profile added.</span></div>
        <a class="btn btn-secondary sq-tg" href="${ADMIN_TG_CONTACT}" target="_blank" rel="noopener noreferrer">${TG_SVG} Contact Admin on Telegram</a>
      </div>${err}`;
  } else if(f.step==='link'){
    body = `${sqWho(p)}<div class="sq-card">
        <div class="sq-card-title">${TG_SVG} Link your Telegram first</div>
        <p>To make sure only you can register as <b>${esc(p?.name||'')}</b>, we send a code to your Telegram. Your profile isn't linked yet. It takes about a minute:</p>
        <ol class="sq-howto"><li>Open the bot and tap <b>Start</b>.</li><li>Tap <b>Share my phone number</b>.</li><li>Come back here and tap <b>I've linked it</b>.</li></ol>
        <a class="btn btn-primary" href="https://t.me/MGefootballbot?start=link" target="_blank" rel="noopener noreferrer" style="width:100%">${TG_SVG} Open the Telegram bot</a>
      </div>
      <p class="text-sm text-muted" style="margin:12px 0 0">Not working? <a href="${ADMIN_TG_CONTACT}" target="_blank" rel="noopener noreferrer">Contact Admin on Telegram</a>. Your phone number may not be on your profile yet.</p>${err}`;
    foot = `<button type="button" class="btn btn-secondary" onclick="sqBack()">Back</button><button type="button" class="btn btn-primary" ${f.busy?'disabled':''} onclick="sqChoose('${f.pid}')">${f.busy?'Checking…':"I've linked it"}</button>`;
  } else if(f.step==='verify'){
    body = `${sqWho(p)}<div class="sq-card">
        <div class="sq-card-title">${TG_SVG} Enter your Telegram code</div>
        <p>We sent a 6-digit code to your Telegram${f.tg ? ` (<b>${esc(f.tg)}</b>)` : ''} from <b>@MGefootballbot</b>.</p>
        <input class="form-input sq-code" id="sqCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" value="${esc(f.code)}" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,6);SQ.flow.code=this.value;document.getElementById('sqNext').disabled=this.value.length!==6" onkeydown="if(event.key==='Enter'&&this.value.length===6)sqVerify()">
        <button type="button" class="btn-link sq-resend" id="sqResend" ${f.wait>0?'disabled':''} onclick="sqSendCode()">${f.wait>0?`Send a new code in ${f.wait}s`:'Send a new code'}</button>
      </div>${err}`;
    foot = `<button type="button" class="btn btn-secondary" onclick="sqBack()">Back</button><button type="button" class="btn btn-primary" id="sqNext" ${f.code.length!==6||f.busy?'disabled':''} onclick="sqVerify()">${f.busy?'Checking…':'Continue'}</button>`;
  } else if(f.step==='upload'){
    body = `${sqWho(p)}
      <p class="sq-lead">${f.replace ? "You're already registered. Upload a new screenshot to replace your squad." : 'Upload a screenshot of the squad you will use in this tournament.'}</p>
      ${f.preview ? `<div class="sq-prev"><img src="${f.preview}" alt="Your squad screenshot preview" onclick="sqViewLocal()">
          <div class="sq-prev-bar"><span class="text-sm">${esc(f.file.name)} · ${f.file.size<1048576 ? Math.max(1,Math.round(f.file.size/1024))+' KB' : (f.file.size/1048576).toFixed(1)+' MB'}</span><label class="btn btn-secondary btn-sm">Replace<input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)"></label></div></div>`
        : `<label class="sq-drop" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();this.classList.remove('over');sqPick(event.dataTransfer)">
          <input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)">
          <span class="sq-drop-ic">${ICON.image}</span><b>Choose squad screenshot</b><span class="text-sm text-muted">PNG, JPG or WEBP · up to ${SQ_MAX_MB} MB</span></label>`}
      <ul class="sq-tips"><li>Show your full squad: starting XI and formation.</li><li>Take it from the eFootball squad screen, not a photo of a screen.</li></ul>
      ${f.busy ? `<div class="sq-progress"><div class="sq-bar"><i style="width:${f.pct||0}%"></i></div><span class="text-sm">${f.pct>=100 ? 'Saving to Google Drive…' : `Uploading… ${f.pct||0}%`}</span></div>` : ''}${err}`;
    foot = `<button type="button" class="btn btn-secondary" ${f.busy?'disabled':''} onclick="sqBack()">Back</button><button type="button" class="btn btn-primary" ${!f.file||f.busy?'disabled':''} onclick="sqSubmit()">${f.busy?'Submitting…':f.replace?'Replace screenshot':'Submit Registration'}</button>`;
  } else if(f.step==='done'){
    body = `<div class="sq-done">
        <div class="sq-done-ic" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
        <h3>${f.replace ? 'Squad updated!' : 'Registration Successful!'}</h3>
        <p>${f.replace ? 'Your new squad screenshot has been saved.' : `You have successfully registered for <b>${esc(t.name)}</b>. Your squad screenshot has been submitted.`}</p>
        ${sqWho(p)}
      </div>`;
    foot = `<button type="button" class="btn btn-secondary" onclick="closeModal();openSquadModal('${f.pid}')">View my squad</button><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`;
  }
  openModal(`
    <div class="modal-head"><div class="modal-title">${f.step==='done' ? 'Registered' : 'Register for Tournament'}</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body sq-body">${f.step!=='done' ? `<div class="sq-tname">${tournamentLogo(t, 28)}<span>${esc(t.name)}</span></div>${regSteps(f.step)}` : ''}${body}</div>
    ${foot ? `<div class="modal-foot">${foot}</div>` : ''}`);
  if(f.step==='pick') setTimeout(()=>{ const i = document.getElementById('sqQ'); if(i && matchMedia('(hover:hover)').matches) i.focus() }, 30);
  if(f.step==='verify') setTimeout(()=>document.getElementById('sqCode')?.focus(), 30);
}
const sqWho = p => p ? `<div class="sq-who">${renderAvatar(p, 40)}<div><b>${esc(p.name)}</b><span>Your player profile</span></div></div>` : '';
function sqListHTML(t, reg){
  const q = (SQ.flow?.q||'').trim().toLowerCase(), key = n => String(n||'').replace(/^mg\s+/i,'').toLowerCase();
  const list = STORE.players.filter(p=>!q || p.name.toLowerCase().includes(q)).sort((a,b)=>key(a.name).localeCompare(key(b.name)));
  if(!list.length) return `<div class="sq-none">No profile called “${esc(SQ.flow.q.trim())}”.</div>`;
  return list.map(p=>{
    const r = (t.registrations||[]).find(x=>x.playerId===p.id), self = r && r.self;
    return `<button type="button" class="sq-item ${r?'reg':''}" ${r && !self ? 'disabled' : ''} onclick="sqChoose('${p.id}')" role="option">
      ${renderAvatar(p, 36)}<span class="sq-item-nm">${esc(p.name)}</span>${r ? `<span class="sq-tag">${self ? 'Registered · update squad' : 'Registered'}</span>` : `<span class="sq-go" aria-hidden="true">›</span>`}</button>`;
  }).join('');
}
function sqFilter(){ const t = STORE.tournaments.find(x=>x.id===SQ.flow?.tid), box = document.getElementById('sqList'); if(t && box) box.innerHTML = sqListHTML(t) }
function sqBack(){
  const f = SQ.flow; if(!f || f.busy) return;
  f.err = ''; f.step = f.step==='upload' || f.step==='verify' || f.step==='link' ? 'pick' : 'pick';
  if(f.step==='pick'){ f.code = ''; f.file = null; f.preview = '' }
  renderRegFlow();
}
async function sqChoose(pid){
  const f = SQ.flow; if(!f || f.busy) return;
  f.pid = pid; f.err = ''; f.busy = true;
  if(f.step==='link') renderRegFlow();
  const r = await sqCall({action:'check', tid:f.tid, pid});
  f.busy = false;
  if(!r.ok){ f.err = r.error; f.step = f.step==='link' ? 'link' : 'pick'; renderRegFlow(); return }
  f.replace = !!r.registered;
  if(!r.linked){ f.step = 'link'; if(f.err===''&&f.triedLink) f.err = "Your profile still isn't linked. Finish the steps in the bot, then try again."; f.triedLink = true; renderRegFlow(); return }
  f.tg = r.tg || ''; f.step = 'verify'; f.code = '';
  renderRegFlow();
  sqSendCode(true);
}
async function sqSendCode(first){
  const f = SQ.flow; if(!f) return;
  const r = await sqCall({action:'code', tid:f.tid, pid:f.pid});
  if(!SQ.flow || SQ.flow!==f) return;
  if(!r.ok){
    if(r.code==='wait' && first){ sqCountdown(r.wait||30); return }   // a code was just sent: use that one
    if(r.code==='not_linked'){ f.step = 'link'; f.err = ''; renderRegFlow(); return }
    f.err = r.error; if(r.code==='wait') sqCountdown(r.wait||30); else renderRegFlow(); return;
  }
  f.err = ''; if(r.tg) f.tg = r.tg;
  if(!first) toast('New code sent on Telegram');
  sqCountdown(45);
}
function sqCountdown(s){
  const f = SQ.flow; if(!f) return;
  clearInterval(f.timer); f.wait = s; renderRegFlow();
  f.timer = setInterval(()=>{
    if(SQ.flow!==f || f.step!=='verify'){ clearInterval(f.timer); return }
    f.wait--; const b = document.getElementById('sqResend');
    if(b){ b.disabled = f.wait>0; b.textContent = f.wait>0 ? `Send a new code in ${f.wait}s` : 'Send a new code' }
    if(f.wait<=0) clearInterval(f.timer);
  }, 1000);
}
async function sqVerify(){
  const f = SQ.flow; if(!f || f.busy || f.code.length!==6) return;
  f.busy = true; f.err = ''; renderRegFlow();
  const r = await sqCall({action:'verify', tid:f.tid, pid:f.pid, code:f.code});
  f.busy = false;
  if(!r.ok){ f.err = r.error; renderRegFlow(); return }
  f.step = 'upload'; renderRegFlow();
}
function sqPick(src){
  const f = SQ.flow; if(!f) return;
  const file = src?.files?.[0]; if(!file) return;
  f.err = '';
  if(!SQ_TYPES.includes(file.type) && !/\.(png|jpe?g|webp)$/i.test(file.name)) f.err = 'Only PNG, JPG or WEBP images can be uploaded.';
  else if(file.size > SQ_MAX_MB*1048576) f.err = `That image is ${(file.size/1048576).toFixed(1)} MB. The limit is ${SQ_MAX_MB} MB.`;
  else if(file.size < 2048) f.err = 'That file is too small to be a screenshot.';
  if(f.err){ renderRegFlow(); return }
  if(f.preview) URL.revokeObjectURL(f.preview);
  f.file = file; f.preview = URL.createObjectURL(file);
  const img = new Image();
  img.onload = ()=>{ if(img.naturalWidth < 300 || img.naturalHeight < 200){ f.err = 'That image is very small. Upload a full screenshot of your squad.'; f.file = null; URL.revokeObjectURL(f.preview); f.preview = '' } renderRegFlow() };
  img.onerror = ()=>{ f.err = "That file couldn't be opened as an image. Try another screenshot."; f.file = null; f.preview = ''; renderRegFlow() };
  img.src = f.preview;
}
function sqViewLocal(){ const f = SQ.flow; if(f?.preview) window.open(f.preview, '_blank', 'noopener') }
function sqSubmit(){
  const f = SQ.flow; if(!f || f.busy || !f.file) return;
  f.busy = true; f.pct = 0; f.err = ''; renderRegFlow();
  const fd = new FormData();
  fd.append('tid', f.tid); fd.append('pid', f.pid); fd.append('code', f.code); fd.append('file', f.file, f.file.name);
  const x = new XMLHttpRequest();
  x.open('POST', `${SUPABASE_URL}/functions/v1/squads`);
  x.setRequestHeader('apikey', SUPABASE_KEY);
  x.timeout = 120000;
  x.upload.onprogress = e=>{ if(e.lengthComputable && SQ.flow===f){ f.pct = Math.round(e.loaded/e.total*100); const bar = document.querySelector('.sq-bar i'), lab = document.querySelector('.sq-progress span'); if(bar) bar.style.width = f.pct+'%'; if(lab) lab.textContent = f.pct>=100 ? 'Saving to Google Drive…' : `Uploading… ${f.pct}%` } };
  const done = r=>{
    if(SQ.flow!==f) return;
    f.busy = false;
    if(r && r.ok){ f.step = 'done'; if(f.preview) URL.revokeObjectURL(f.preview); f.preview = ''; f.file = null; renderRegFlow(); return }
    f.err = r?.error || "Your registration couldn't be completed. Please try again.";
    if(r?.code==='bad_code'){ f.step = 'verify'; f.code = '' }
    renderRegFlow();
  };
  x.onload = ()=>{ let j = null; try{ j = JSON.parse(x.responseText) }catch{} done(j || {ok:false, error:`The server didn't answer properly (${x.status}). You're not registered yet. Please try again.`}) };
  x.onerror = ()=>done({ok:false, error:"The upload failed. Check your internet connection. You're not registered yet."});
  x.ontimeout = ()=>done({ok:false, error:"The upload took too long. Check your connection and try again. You're not registered yet."});
  x.send(fd);
}

/* ---------- squad screenshots on profiles ---------- */
function playerSquads(pid){
  const out = [];
  STORE.tournaments.forEach(t=>{ if(t.status==='draft' && !isAdmin()) return; (t.registrations||[]).forEach(r=>{ if(r.playerId===pid && r.squad?.url) out.push({t, url:r.squad.url, at:r.squad.at || r.date}) }) });
  return out.sort((a,b)=>String(b.at).localeCompare(String(a.at)));
}
function squadChipHTML(p){
  const sq = playerSquads(p.id);
  return sq.length
    ? `<button type="button" class="sq-chip" onclick="openSquadModal('${p.id}')"><img src="${esc(sq[0].url)}" alt="" loading="lazy"><span><b>Squad</b><span>${esc(sq[0].t.name)}</span></span><span class="sq-go" aria-hidden="true">›</span></button>`
    : `<button type="button" class="sq-chip empty" onclick="openSquadModal('${p.id}')"><span class="sq-chip-ic">${ICON.image}</span><span><b>Squad</b><span>No squad screenshot yet</span></span></button>`;
}
function openSquadModal(pid, tid){
  const p = STORE.players.find(x=>x.id===pid); if(!p) return;
  const sq = playerSquads(pid), cur = sq.find(x=>x.t.id===tid) || sq[0];
  openModal(`
    <div class="modal-head"><div class="pm-head">${renderAvatar(p, 40)}<div style="min-width:0"><div class="modal-title">${esc(p.name)}</div><div class="text-sm text-muted">Squad screenshot</div></div></div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${cur ? `
        ${sq.length>1 ? `<div class="sq-tabs" role="tablist">${sq.map(x=>`<button type="button" role="tab" class="${x===cur?'on':''}" aria-selected="${x===cur}" onclick="openSquadModal('${pid}','${x.t.id}')">${esc(x.t.name)}</button>`).join('')}</div>` : ''}
        <figure class="sq-figure">
          <a href="${esc(cur.url)}" target="_blank" rel="noopener noreferrer" title="Open full size"><img src="${esc(cur.url)}" alt="${esc(p.name)} squad for ${esc(cur.t.name)}"></a>
          <figcaption><span>${esc(cur.t.name)} · submitted ${fmtDateTime(cur.at)}</span><a class="btn btn-secondary btn-sm" href="${esc(cur.url)}" target="_blank" rel="noopener noreferrer">Open full size</a>${isAdmin() ? `<button type="button" class="btn btn-secondary btn-sm" onclick="sqOpenDrive('${cur.t.id}','${pid}')">Open in Google Drive</button>` : ''}</figcaption>
        </figure>`
      : `<div class="sq-empty"><span class="sq-drop-ic">${ICON.image}</span><b>No squad screenshot yet</b><span class="text-sm text-muted">It appears here when ${esc(p.name)} registers for a tournament through the app.</span></div>`}
    </div>`, 'lg');
}
async function sqOpenDrive(tid, pid){
  const w = window.open('about:blank', '_blank');
  const r = await sqCall({action:'list', tid}, true);
  const row = r.ok && r.rows.find(x=>x.player_id===pid);
  if(row && w){ w.location = row.drive_url; return }
  if(w) w.close();
  toast(r.ok ? 'This screenshot is not in Google Drive' : r.error, true);
}

/* ---------- organiser: Players tab ---------- */
function regAdminBarHTML(t){
  if(!regEnabled(t)) return '';
  const n = selfRegCount(t);
  setTimeout(sqDriveHint, 0);
  return `<div class="reg-admin">
    <span class="badge ${regOpen(t)?'badge-open':'badge-format'}">${regOpen(t) ? 'Registration open' : t.status==='draft' ? 'Opens when status is Open' : regDeadlinePassed(t) ? 'Registration closed' : 'Registration not open'}</span>
    <span class="text-sm text-muted">${n} registered through the app${t.regDeadline ? ` · closes ${fmtDateTime(t.regDeadline)}` : ''}</span>
    <span id="sqDriveHint" class="text-sm"></span>
  </div>`;
}
async function sqDriveHint(){
  const el = document.getElementById('sqDriveHint'); if(!el) return;
  const ok = await squadsReady();
  if(ok===false && document.getElementById('sqDriveHint')) document.getElementById('sqDriveHint').innerHTML = `<span class="sq-warn">Google Drive isn't connected, so players can't register yet.</span> <button type="button" class="btn-link" onclick="navigate('admin')">Connect it</button>`;
}
function squadCellHTML(t, r){
  if(!r.squad?.url) return `<span class="text-muted text-sm">${r.self ? '—' : 'Added by organiser'}</span>`;
  return `<button type="button" class="sq-thumb" onclick="openSquadModal('${r.playerId}','${t.id}')" aria-label="View squad screenshot"><img src="${esc(r.squad.url)}" alt="" loading="lazy"></button>`;
}
async function removeSelfRegistration(tid, pid){
  const r = await sqCall({action:'remove', tid, pid}, true);
  if(!r.ok){ toast(r.error || "Couldn't remove the registration", true); return false }
  return true;
}

/* ---------- organiser: Admin Panel card ---------- */
function driveCardHTML(){
  setTimeout(renderDriveStatus, 0);
  return `<section class="card" style="display:flex;flex-direction:column;gap:12px">
    <h2 class="card-title"><span class="gd-ic" aria-hidden="true">${ICON.image}</span> Google Drive · Player Squads</h2>
    <p class="page-sub">Squad screenshots from tournament registration are saved in the <b>Player Squads</b> folder of your Google Drive, one folder per tournament.</p>
    <div id="driveStatus"><span class="text-sm text-muted">Checking the connection…</span></div>
  </section>`;
}
async function renderDriveStatus(){
  const box = document.getElementById('driveStatus'); if(!box) return;
  const s = await sqCall({action:'drive_status'}, true);
  if(!document.getElementById('driveStatus')) return;
  if(!s.ok){ box.innerHTML = `<div class="sq-err">${esc(s.error)}</div>`; return }
  SQ.drive = s;
  if(s.connected && s.working){
    box.innerHTML = `<div class="gd-ok"><span class="gd-dot"></span><div><b>Connected${s.email ? ` · ${esc(s.email)}` : ''}</b><span class="text-sm text-muted">Players can register and upload squads.</span></div></div>
      <div class="toolbar-actions">${s.folderUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(s.folderUrl)}" target="_blank" rel="noopener noreferrer">Open Player Squads</a>` : ''}<button type="button" class="btn btn-secondary btn-sm" id="gdTestBtn" onclick="driveTest()">Test upload</button><button type="button" class="btn btn-secondary btn-sm" onclick="driveConnect()">Reconnect</button><button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger-ink)" onclick="driveDisconnect()">Disconnect</button></div>`;
    return;
  }
  box.innerHTML = `
    ${s.connected && !s.working ? `<div class="sq-err">Drive is connected but not working: ${esc(s.error||'unknown error')}. Reconnect below.</div>` : ''}
    <ol class="gd-steps">
      <li>Open <a href="https://console.cloud.google.com/apis/library/drive.googleapis.com" target="_blank" rel="noopener noreferrer">Google Cloud Console</a> with the Google account that should keep the squads. Create a project if asked, then press <b>Enable</b> for the Google Drive API.</li>
      <li>Go to <a href="https://console.cloud.google.com/auth/branding" target="_blank" rel="noopener noreferrer">Google Auth Platform</a> → <b>Get started</b>. App name: <i>Milandhoo eFootball</i>, your email, Audience <b>External</b>. Then under <b>Audience</b> press <b>Publish app</b> (otherwise access stops after 7 days).</li>
      <li>Under <a href="https://console.cloud.google.com/auth/clients" target="_blank" rel="noopener noreferrer">Clients</a> → <b>Create client</b> → <b>Web application</b>. Add this <b>Authorised redirect URI</b>:
        <div class="link-box"><input class="form-input" readonly value="${esc(s.redirectUri)}" onclick="this.select()" aria-label="Redirect URI"><button type="button" class="btn btn-secondary" onclick="copyText('${esc(s.redirectUri)}')">Copy</button></div></li>
      <li>Paste the <b>Client ID</b> and <b>Client secret</b> here, save, then press <b>Connect Google Drive</b>.</li>
    </ol>
    <div class="form-group" style="margin:0"><label class="form-label" for="gd_id">Client ID</label><input class="form-input" id="gd_id" placeholder="…apps.googleusercontent.com" value="${esc(s.clientId||'')}" autocomplete="off"></div>
    <div class="form-group" style="margin:0"><label class="form-label" for="gd_secret">Client secret</label><input class="form-input" id="gd_secret" type="password" placeholder="${s.configured ? 'Saved · paste again to change' : 'GOCSPX-…'}" autocomplete="off"></div>
    <div class="toolbar-actions"><button type="button" class="btn btn-secondary" onclick="driveSave()">Save</button><button type="button" class="btn btn-primary" ${s.configured?'':'disabled'} onclick="driveConnect()">Connect Google Drive</button></div>`;
}
async function driveSave(){
  const id = document.getElementById('gd_id').value.trim(), secret = document.getElementById('gd_secret').value.trim();
  if(!secret && SQ.drive?.configured && id===SQ.drive.clientId){ toast('Already saved'); return }
  const r = await sqCall({action:'drive_config', client_id:id, client_secret:secret}, true);
  if(!r.ok){ toast(r.error, true); return }
  toast('Saved. Now press Connect Google Drive'); renderDriveStatus();
}
async function driveConnect(){
  const w = window.open('about:blank', '_blank');
  const r = await sqCall({action:'drive_auth'}, true);
  if(!r.ok){ if(w) w.close(); toast(r.error, true); return }
  if(w) w.location = r.url; else location.href = r.url;
  toast('Finish in the Google window, then come back here');
  const iv = setInterval(async ()=>{ if(!document.getElementById('driveStatus')){ clearInterval(iv); return } const s = await sqCall({action:'drive_status'}, true); if(s.ok && s.connected && s.working){ clearInterval(iv); SQ.ready = true; renderDriveStatus(); toast('Google Drive connected') } }, 4000);
  setTimeout(()=>clearInterval(iv), 10*60000);
}
async function driveTest(){
  const btn = document.getElementById('gdTestBtn'); if(btn){ btn.disabled = true; btn.textContent = 'Testing…' }
  const r = await sqCall({action:'drive_test'}, true);
  if(btn){ btn.disabled = false; btn.textContent = 'Test upload' }
  toast(r.ok ? 'Test upload worked: a file was saved to Player Squads and removed' : 'Test upload failed: ' + r.error, !r.ok);
}
async function driveDisconnect(){
  const ok = await confirmDialog('Disconnect Google Drive', 'Players will not be able to register until Drive is connected again. Files already in Drive stay there.', 'Disconnect');
  if(!ok) return;
  const r = await sqCall({action:'drive_disconnect'}, true);
  if(!r.ok){ toast(r.error, true); return }
  SQ.ready = false; toast('Google Drive disconnected'); renderDriveStatus();
}

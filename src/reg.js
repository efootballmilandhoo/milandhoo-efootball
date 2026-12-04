/* =========================
   TOURNAMENT SELF-REGISTRATION + SQUAD SCREENSHOTS
   Players pick their profile, confirm it's them and (the first time) attach a squad screenshot.
   The "squads" server function checks everything and saves it: the registration in the database,
   the screenshot in the app's storage and on the player's profile, where everyone can see it.
   The app only shows "Registration Successful" after the server confirms it was all saved.
   ========================= */
// Organiser contact for players without a profile: +960 7376040 on Telegram.
const ADMIN_TG_CONTACT = 'https://t.me/+9607376040';
const SQ_MAX_MB = 10;
const SQ_TYPES = ['image/png','image/jpeg','image/webp'];
const SQ = {flow:null};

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

/* Banner on the tournament page (all tabs) while self-registration is on. */
function regBannerHTML(t){
  if(!regEnabled(t) || (t.status!=='open' && t.status!=='draft')) return '';
  const n = (t.registrations||[]).length, dl = t.regDeadline;
  if(t.status==='draft') return isAdmin() ? `<div class="reg-banner muted"><div class="reg-banner-ic">${ICON.users}</div><div class="reg-banner-info"><div class="reg-banner-title">Player registration is on</div><div class="reg-banner-sub">Players can register once you set the status to Open.</div></div></div>` : '';
  if(regDeadlinePassed(t)) return `<div class="reg-banner closed"><div class="reg-banner-ic">${ICON.calendar}</div><div class="reg-banner-info"><div class="reg-banner-title">Registration closed</div><div class="reg-banner-sub">${n} player${n===1?'':'s'} registered · closed ${fmtDateTime(dl)}</div></div></div>`;
  return `<div class="reg-banner">
    <div class="reg-banner-ic">${ICON.users}</div>
    <div class="reg-banner-info"><div class="reg-banner-kicker">Registration open</div><div class="reg-banner-title">Join ${esc(t.name)}</div>
      <div class="reg-banner-sub">${n} registered${dl ? ` · closes <b>${fmtDateTime(dl)}</b>` : ''}</div>${dl ? `<div class="reg-cd">${cdHTML(dl)}</div>` : ''}</div>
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
      <span><b>Player registration</b><span class="text-sm text-muted">Players register themselves: they pick their profile and attach a squad screenshot.</span></span>
    </label>
    <div id="${prefix}_regopts" class="${on?'':'hidden'}" style="margin-top:14px">
      <div class="form-group" style="margin-bottom:8px"><label class="form-label" for="${prefix}_regdl_d">Registration closes (optional)</label>${dtField(prefix+'_regdl', t?.regDeadline || '')}</div>
      <div class="text-xs text-muted">Open while the tournament status is <b>Open</b>, until you start the tournament${t && !t._new ? ` · ${n} registered through the app so far` : ''}.</div>
    </div>
  </div>`;
}
function readRegSettings(prefix, t){
  const box = document.getElementById(prefix+'_selfreg'); if(!box) return;
  if(box.checked) t.selfReg = true; else delete t.selfReg;
  const dl = readDT(prefix+'_regdl');
  if(box.checked && dl) t.regDeadline = dl; else delete t.regDeadline;
}

/* ---------- player flow: 1 pick profile, 2 confirm + squad ---------- */
function openRegisterFlow(tid){
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(!t) return;
  if(!regOpen(t)){ toast(regDeadlinePassed(t) ? 'The registration deadline has passed' : 'Registration is not open', true); return }
  SQ.flow = {tid, step:'pick', q:'', pid:null, squad:null, change:false, file:null, preview:'', confirm:false, err:'', busy:false};
  renderRegFlow();
}
function regSteps(step){
  const i = step==='pick' ? 0 : 1;
  return `<ol class="sq-steps" aria-label="Steps">${['Your profile','Confirm & squad'].map((l,k)=>`<li class="${k<i?'done':k===i?'on':''}"><span>${k<i?ic('check',14):k+1}</span>${l}</li>`).join('')}</ol>`;
}
function renderRegFlow(){
  const f = SQ.flow; if(!f) return;
  const t = STORE.tournaments.find(x=>x.id===f.tid); if(!t){ closeModal(); return }
  const p = f.pid ? STORE.players.find(x=>x.id===f.pid) : null;
  const err = f.err ? `<div class="sq-err" role="alert">${esc(f.err)}</div>` : '';
  let body = '', foot = '';
  if(f.step==='pick'){
    body = `<p class="sq-lead">Find your player profile.</p>
      <input class="form-input sq-search" id="sqQ" type="search" placeholder="Search your name" autocomplete="off" enterkeyhint="search" value="${esc(f.q)}" oninput="SQ.flow.q=this.value;sqFilter()">
      <div class="sq-list" id="sqList" role="listbox" aria-label="Player profiles">${sqListHTML(t)}</div>
      <div class="sq-missing">
        <div class="sq-missing-ic">?</div>
        <div><b>Can't find your player profile?</b><span>You need a player profile to join this tournament. Contact an admin to get your profile added.</span></div>
        <a class="btn btn-secondary sq-tg" href="${ADMIN_TG_CONTACT}" target="_blank" rel="noopener noreferrer">${TG_SVG} Contact Admin on Telegram</a>
      </div>${err}`;
  } else if(f.step==='confirm'){
    const useSaved = f.squad && !f.change;
    const dropBox = f.preview
        ? `<div class="sq-prev"><img src="${f.preview}" alt="Your squad screenshot preview" onclick="window.open(SQ.flow.preview,'_blank','noopener')">
            <div class="sq-prev-bar"><span class="text-sm">${esc(f.file.name)} · ${f.file.size<1048576 ? Math.max(1,Math.round(f.file.size/1024))+' KB' : (f.file.size/1048576).toFixed(1)+' MB'}</span><label class="btn btn-secondary btn-sm">Replace<input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)"></label></div></div>`
        : `<label class="sq-drop" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();this.classList.remove('over');sqPick(event.dataTransfer)">
            <input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)">
            <span class="sq-drop-ic">${ICON.image}</span><b>${f.squad ? 'Upload your new squad' : 'Attach squad screenshot'}</b><span class="text-sm text-muted">PNG, JPG or WEBP · up to ${SQ_MAX_MB} MB</span></label>`;
    // A player with a squad from an earlier tournament: it is already attached; they only say whether it changed.
    const squadBox = f.squad ? `
      <div class="sq-saved sq-saved-big ${useSaved?'':'dim'}"><img src="${esc(f.squad.url)}" alt="Your saved squad" onclick="window.open('${esc(f.squad.url)}','_blank','noopener')">
        <div class="sq-saved-info"><b>${useSaved ? ic('circle-check',16)+' Squad attached' : 'Your previous squad'}</b><span>From your last registration · ${fmtDate(f.squad.at)}</span></div></div>
      <div class="sq-q"><span class="sq-q-h">Has your squad changed since then?</span>
        <div class="sq-q-opts" role="radiogroup">
          <button type="button" role="radio" aria-checked="${useSaved}" class="sq-q-o ${useSaved?'on':''}" onclick="SQ.flow.change=false;SQ.flow.file=null;if(SQ.flow.preview)URL.revokeObjectURL(SQ.flow.preview);SQ.flow.preview='';SQ.flow.err='';renderRegFlow()">${ic('check',18)}<span><b>No, use this squad</b><small>Nothing to upload</small></span></button>
          <button type="button" role="radio" aria-checked="${!useSaved}" class="sq-q-o ${!useSaved?'on':''}" onclick="SQ.flow.change=true;SQ.flow.err='';renderRegFlow()">${ic('upload',18)}<span><b>Yes, upload a new one</b><small>It replaces the old screenshot</small></span></button>
        </div>
      </div>
      ${useSaved ? '' : dropBox}` : dropBox;
    body = `<div class="sq-who big">${renderAvatar(p, 52)}<div><span>Registering as</span><b>${esc(p?.name||'')}</b></div><button type="button" class="btn-link" onclick="sqBack()">Not you?</button></div>
      <div class="sq-sec"><div class="sq-sec-title">Squad screenshot${useSaved ? '' : ' <i>required</i>'}</div>${squadBox}
        ${f.squad ? (useSaved ? '' : `<p class="text-sm text-muted" style="margin:0">Your previous screenshot is removed and the new one shows on your profile.</p>`) : `<p class="text-sm text-muted" style="margin:0">A screenshot of your eFootball squad screen showing your starting XI. It appears on your public player profile.</p>`}
      </div>
      <label class="sq-confirm"><input type="checkbox" id="sqConfirm" ${f.confirm?'checked':''} onchange="SQ.flow.confirm=this.checked;sqSyncSubmit()"><span>I confirm I am <b>${esc(p?.name||'')}</b></span></label>
      ${f.busy ? `<div class="sq-progress"><div class="sq-bar"><i style="width:${f.pct||0}%"></i></div><span class="text-sm">${f.pct>=100 || !f.file ? 'Saving…' : `Uploading… ${f.pct||0}%`}</span></div>` : ''}${err}`;
    foot = `<button type="button" class="btn btn-secondary" ${f.busy?'disabled':''} onclick="sqBack()">Back</button><button type="button" class="btn btn-primary" id="sqSubmit" ${!sqCanSubmit()||f.busy?'disabled':''} onclick="sqSubmit()">${f.busy?'Registering…':'Register'}</button>`;
  } else if(f.step==='done'){
    body = `<div class="sq-done">
        <div class="sq-done-ic" aria-hidden="true">${ic('circle-check',40)}</div>
        <h3>Registration Successful!</h3>
        <p>You have successfully registered for <b>${esc(t.name)}</b>.${f.newSquad ? ' Your squad screenshot has been submitted and is on your profile.' : ''}</p>
        ${sqWho(p)}
      </div>
      <div id="sqTg">${typeof tgStatusHTML==='function' ? tgStatusHTML(f.pid) : ''}</div>`;
    if(typeof loadTgLinked==='function') loadTgLinked(true).then(()=>{ const el = document.getElementById('sqTg'); if(el) el.innerHTML = tgStatusHTML(f.pid) });
    foot = `<button type="button" class="btn btn-secondary" onclick="closeModal();openSquadModal('${f.pid}')">View my squad</button><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`;
  }
  openModal(`
    <div class="modal-head"><div class="modal-title">${f.step==='done' ? 'Registered' : 'Register for Tournament'}</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body sq-body">${f.step!=='done' ? `<div class="sq-tname">${tournamentLogo(t, 28)}<span>${esc(t.name)}</span></div>${regSteps(f.step)}` : ''}${body}</div>
    ${foot ? `<div class="modal-foot">${foot}</div>` : ''}`);
  if(f.step==='pick') setTimeout(()=>{ const i = document.getElementById('sqQ'); if(i && matchMedia('(hover:hover)').matches) i.focus() }, 30);
}
const sqWho = p => p ? `<div class="sq-who">${renderAvatar(p, 40)}<div><b>${esc(p.name)}</b><span>Your player profile</span></div></div>` : '';
const sqCanSubmit = () => { const f = SQ.flow; return !!(f && f.confirm && ((f.squad && !f.change) || f.file)) };
function sqSyncSubmit(){ const b = document.getElementById('sqSubmit'); if(b) b.disabled = !sqCanSubmit() || SQ.flow.busy }
function sqListHTML(t){
  const q = (SQ.flow?.q||'').trim().toLowerCase(), key = n => String(n||'').replace(/^mg\s+/i,'').toLowerCase();
  const list = STORE.players.filter(p=>!q || p.name.toLowerCase().includes(q)).sort((a,b)=>key(a.name).localeCompare(key(b.name)));
  if(!list.length) return `<div class="sq-none">No profile called “${esc(SQ.flow.q.trim())}”.</div>`;
  return list.map(p=>{
    const r = (t.registrations||[]).some(x=>x.playerId===p.id);
    return `<button type="button" class="sq-item ${r?'reg':''}" ${r ? 'disabled' : ''} onclick="sqChoose('${p.id}')" role="option">
      ${renderAvatar(p, 36)}<span class="sq-item-nm">${esc(p.name)}</span>${r ? `<span class="sq-tag">Registered</span>` : `<span class="sq-go" aria-hidden="true">›</span>`}</button>`;
  }).join('');
}
function sqFilter(){ const t = STORE.tournaments.find(x=>x.id===SQ.flow?.tid), box = document.getElementById('sqList'); if(t && box) box.innerHTML = sqListHTML(t) }
function sqBack(){
  const f = SQ.flow; if(!f || f.busy) return;
  if(f.preview) URL.revokeObjectURL(f.preview);
  Object.assign(f, {step:'pick', pid:null, squad:null, change:false, file:null, preview:'', confirm:false, err:''});
  renderRegFlow();
}
async function sqChoose(pid){
  const f = SQ.flow; if(!f || f.busy) return;
  f.err = ''; f.busy = true;
  const el = [...document.querySelectorAll('.sq-item')].find(b=>b.getAttribute('onclick')===`sqChoose('${pid}')`); if(el) el.classList.add('busy');
  const r = await sqCall({action:'check', tid:f.tid, pid});
  f.busy = false;
  if(SQ.flow!==f) return;
  if(!r.ok){ f.err = r.error; renderRegFlow(); return }
  Object.assign(f, {step:'confirm', pid, squad:r.squad || null, change:false, file:null, preview:'', confirm:false});
  renderRegFlow();
}
function sqPick(src){
  const f = SQ.flow; if(!f) return;
  const file = src?.files?.[0]; if(!file) return;
  f.err = '';
  if(!SQ_TYPES.includes(file.type) && !/\.(png|jpe?g|webp)$/i.test(file.name)) f.err = 'Only PNG, JPG or WEBP images can be attached.';
  else if(file.size > SQ_MAX_MB*1048576) f.err = `That image is ${(file.size/1048576).toFixed(1)} MB. The limit is ${SQ_MAX_MB} MB.`;
  else if(file.size < 2048) f.err = 'That file is too small to be a screenshot.';
  if(f.err){ renderRegFlow(); return }
  if(f.preview) URL.revokeObjectURL(f.preview);
  f.file = file; f.preview = URL.createObjectURL(file);
  const img = new Image();
  img.onload = ()=>{ if(img.naturalWidth < 300 || img.naturalHeight < 200){ f.err = 'That image is very small. Attach a full screenshot of your squad.'; f.file = null; URL.revokeObjectURL(f.preview); f.preview = '' } renderRegFlow() };
  img.onerror = ()=>{ f.err = "That file couldn't be opened as an image. Try another screenshot."; f.file = null; f.preview = ''; renderRegFlow() };
  img.src = f.preview;
}
function sqSubmit(){
  const f = SQ.flow; if(!f || f.busy || !sqCanSubmit()) return;
  f.busy = true; f.pct = 0; f.err = ''; renderRegFlow();
  const fd = new FormData();
  fd.append('tid', f.tid); fd.append('pid', f.pid); fd.append('confirm', '1');
  if(f.file && (f.change || !f.squad)) fd.append('file', f.file, f.file.name);
  const x = new XMLHttpRequest();
  x.open('POST', `${SUPABASE_URL}/functions/v1/squads`);
  x.setRequestHeader('apikey', SUPABASE_KEY);
  x.timeout = 120000;
  x.upload.onprogress = e=>{ if(e.lengthComputable && SQ.flow===f && f.file){ f.pct = Math.round(e.loaded/e.total*100); const bar = document.querySelector('.sq-bar i'), lab = document.querySelector('.sq-progress span'); if(bar) bar.style.width = f.pct+'%'; if(lab) lab.textContent = f.pct>=100 ? 'Saving…' : `Uploading… ${f.pct}%` } };
  const done = r=>{
    if(SQ.flow!==f) return;
    f.busy = false;
    if(r && r.ok){
      // Show it straight away; the live update from the server follows.
      const pl = STORE.players.find(p=>p.id===f.pid); if(pl && r.squad) pl.squad = {...(pl.squad||{}), ...r.squad};
      f.newSquad = !!r.newSquad; f.step = 'done'; if(f.preview) URL.revokeObjectURL(f.preview); f.preview = ''; f.file = null; renderRegFlow(); return;
    }
    f.err = r?.error || "Your registration couldn't be completed. Please try again.";
    if(r?.code==='already' || r?.code==='closed'){ f.step = 'pick' }
    renderRegFlow();
  };
  x.onload = ()=>{ let j = null; try{ j = JSON.parse(x.responseText) }catch{} done(j || {ok:false, error:`The server didn't answer properly (${x.status}). You're not registered yet. Please try again.`}) };
  x.onerror = ()=>done({ok:false, error:"The upload failed. Check your internet connection. You're not registered yet."});
  x.ontimeout = ()=>done({ok:false, error:"The upload took too long. Check your connection and try again. You're not registered yet."});
  x.send(fd);
}

/* ---------- squad screenshot on player profiles (public) ---------- */
/* Squad row at the bottom of a player card. No thumbnail: the full-size screenshots are large, and
   loading one per card would make the Players page slow on phones. */
function squadChipHTML(p){
  return p.squad?.url
    ? `<button type="button" class="sq-chip squad-row" onclick="openSquadModal('${p.id}')" aria-label="View ${esc(p.name)}'s squad"><span class="sq-chip-ic">${ICON.image}</span><b>Squad</b><span class="sq-chip-meta">Updated ${fmtDate(p.squad.at)}</span><span class="sq-go" aria-hidden="true">›</span></button>`
    : `<div class="sq-chip squad-row empty"><span class="sq-chip-ic">${ICON.image}</span><b>Squad</b><span class="sq-chip-meta">Not added yet</span></div>`;
}
function openSquadModal(pid){
  const p = STORE.players.find(x=>x.id===pid); if(!p) return;
  const sq = p.squad?.url ? p.squad : null;
  openModal(`
    <div class="modal-head"><div class="pm-head">${renderAvatar(p, 40)}<div style="min-width:0"><div class="modal-title">${esc(p.name)}</div><div class="text-sm text-muted">Squad screenshot</div></div></div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${sq ? `<figure class="sq-figure">
          <a href="${esc(sq.url)}" target="_blank" rel="noopener noreferrer" title="Open full size"><img src="${esc(sq.url)}" alt="${esc(p.name)} squad"></a>
          <figcaption><span>Updated ${fmtDateTime(sq.at)}</span><a class="btn btn-secondary btn-sm" href="${esc(sq.url)}" target="_blank" rel="noopener noreferrer">Open full size</a>${isAdmin() ? `<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger-ink)" onclick="removeSquad('${pid}')">Remove</button>` : ''}</figcaption>
        </figure>`
      : `<div class="sq-empty"><span class="sq-drop-ic">${ICON.image}</span><b>No squad screenshot yet</b><span class="text-sm text-muted">It appears here when ${esc(p.name)} registers for a tournament.</span></div>`}
    </div>`, 'lg');
}
async function removeSquad(pid){
  const p = STORE.players.find(x=>x.id===pid);
  const ok = await confirmDialog('Remove squad screenshot', `Remove ${p?.name||'this player'}'s squad screenshot? They'll attach a new one next time they register.`, 'Remove');
  if(!ok) return;
  const r = await sqCall({action:'squad_remove', pid}, true);
  if(!r.ok){ toast(r.error || "Couldn't remove it", true); return }
  if(p) delete p.squad;
  toast('Squad screenshot removed'); rerender();
}

/* ---------- organiser: Players tab ---------- */
function regAdminBarHTML(t){
  if(!regEnabled(t)) return '';
  const n = selfRegCount(t);
  return `<div class="reg-admin">
    <span class="badge ${regOpen(t)?'badge-open':'badge-format'}">${regOpen(t) ? 'Registration open' : t.status==='draft' ? 'Opens when status is Open' : regDeadlinePassed(t) ? 'Registration closed' : 'Registration not open'}</span>
    <span class="text-sm text-muted">${n} registered themselves${t.regDeadline ? ` · closes ${fmtDateTime(t.regDeadline)}` : ''}</span>
  </div>`;
}
function squadCellHTML(t, r){
  const p = STORE.players.find(x=>x.id===r.playerId);
  if(!p?.squad?.url) return `<span class="text-muted text-sm">No squad</span>`;
  return `<button type="button" class="sq-thumb" onclick="openSquadModal('${r.playerId}')" aria-label="View ${esc(p.name)}'s squad"><img src="${esc(p.squad.url)}" alt="" loading="lazy"></button>`;
}
async function removeSelfRegistration(tid, pid){
  const r = await sqCall({action:'remove', tid, pid}, true);
  if(!r.ok){ toast(r.error || "Couldn't remove the registration", true); return false }
  return true;
}

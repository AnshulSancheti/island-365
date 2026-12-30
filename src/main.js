import { Island } from './island.js';
import { PLOTS, MONTHS, START, dateOf } from './layout.js';
import { KINDS } from './models.js';
import { simulate } from './sim.js';
import { fresh, valid, unlock } from './vault.js';
import { encode } from 'uqr';

const $ = id => document.getElementById(id), params = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SIZES = ['Small', 'Good', 'Big'], DAYS = ['building', 'study', 'earning', 'active', 'people', 'rest'], TAU = Math.PI * 2;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } } };

// Clock. ?now=2027-03-14T21:00 pretends it is another moment (local testing only: the server ignores it once published).
const fake = params.get('now') && Date.parse(params.get('now')), began = performance.now();
const now = () => new Date(fake ? fake + performance.now() - began : Date.now());
const today = () => { const d = now(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5); };
const hourNow = () => params.has('hour') ? +params.get('hour') : now().getHours() + now().getMinutes() / 60;
const longDate = i => dateOf(i).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

let isle, mode = 'hero', isl = null, vault = null, picked = -1, film = null, seenDay = today(), pics = null, draft = null;
const sim = simulate(), narrow = () => innerWidth <= 760, own = () => mode === 'own', year = () => Math.min(364, today());

async function api(method, path, body) {
  const headers = {}; if (vault) headers.authorization = 'Bearer ' + vault.token; if (body) headers['content-type'] = 'application/json'; if (fake) headers['x-now'] = now().toISOString();
  const r = await fetch('/api/' + path, { method, headers, body: body && JSON.stringify(body) });
  const v = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(v.error || 'server'), { status: r.status }); return v;
}
const why = (e, other) => e.message === 'slow' ? 'Your network is very busy right now. Try again in a minute.' : other;
let toastT; const toast = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 3200); };
async function copy(text, done) { try { await navigator.clipboard.writeText(text); toast(done); } catch { prompt('Copy this link:', text); } }

// What stands on each plot right now
const plots = (v = isl) => PLOTS.map((_, i) => v.days[i] ? { kind: v.days[i].kind, size: v.days[i].size } : i < v.start ? 'meadow' : i < today() - 2 ? 'wild' : null);
const open = i => own() && i >= isl.start && i <= today() && i >= today() - 2 && i < 365;

function frameView() {
  const n = narrow(), side = !$('check').hidden || !$('sheet').hidden;
  if (mode === 'hero') isle.shift(n ? 0 : -.2, n ? -.05 : 0); else if (side) isle.shift(n ? 0 : .13, n ? ($('check').hidden ? .27 : .345) : 0); else if (!$('sign').hidden) isle.shift(0, n ? .12 : .1); else isle.shift(0, 0);
}
function home() { isle.whole(today() < 0 ? .26 : PLOTS[Math.max(0, year())].a + .3); frameView(); }

function refresh(grow = false) {
  if (!isl || film || riding) return; const t = today(), list = plots(); isle.show(list, { grow, stagger: .05 });
  const built = list.filter(d => d?.kind !== undefined).length, wild = list.filter(d => d === 'wild').length;
  const whose = mode === 'view' ? (isl.name ? `${isl.name}’s island` : 'An island') : '';
  $('day').textContent = t < 0 ? 'Day 0 of 365' : t > 364 ? '2027, complete' : `Day ${t + 1} of 365`;
  $('tally').textContent = [whose, t < 0 ? `First plot opens in ${-t} ${t === -1 ? 'day' : 'days'}` : `${built} built${wild ? `, ${wild} wild` : ''}`].filter(Boolean).join(' · ');
  isle.setToday(own() && t < 365 && t >= 0 ? t : -1); if (!own()) isle.point(Math.max(0, year()));
  const b = $('build'); b.hidden = false;
  if (mode === 'view') { b.textContent = store.get('key') ? 'My island' : 'Start my island'; }
  else if (t < 0 || t > 364) b.hidden = true; else b.textContent = isl.days[t] ? 'Change today' : 'Build today';
  $('ride').hidden = false; $('replay').hidden = built < 2; $('share').hidden = false; $('menu').hidden = mode === 'view';
}

function setMode(m) {
  mode = m; document.body.classList.toggle('live', m !== 'hero'); document.body.classList.toggle('own', m === 'own'); $('hero').hidden = m !== 'hero'; $('top').hidden = $('bar').hidden = m === 'hero';
  $('tag').hidden = m !== 'hero'; $('tag').textContent = 'Simulated year'; closeAll(); frameView();
}
function closeAll() { $('sign').hidden = $('sheet').hidden = true; if (!$('check').hidden) endCheck(); picked = -1; $('bar').hidden = mode === 'hero'; }

// ---- Replay: the year rebuilds itself while the lighthouse sweeps round
function play(list, { from = 0, to = 364, secs, lines = {}, sweep = false, done }) {
  closeAll(); const shown = Array(365).fill(null); for (let i = 0; i < from; i++) shown[i] = list[i]; isle.setToday(-1); isle.show(shown);
  isle.quick = true; film = { list, from, to, secs, lines, sweep, done, shown, at: from - 1, t: -.6, said: -9 };
  $('bar').hidden = true; if (mode !== 'hero') { $('tag').textContent = 'Tap to stop'; $('tag').hidden = false; }
}
function roll(dt) {
  const f = film; f.t += dt; const p = Math.min(1, Math.max(0, f.t / f.secs)), upto = f.t < 0 ? f.from - 1 : Math.min(f.to, f.from + Math.floor(p * (f.to - f.from + 1)));
  if (upto > f.at) {
    for (let i = f.at + 1; i <= upto; i++) f.shown[i] = f.list[i]; isle.show(f.shown, { grow: true }); isle.point(upto);
    if (mode !== 'hero') { $('day').textContent = `Day ${upto + 1} of 365`; $('tally').textContent = longDate(upto); }
    for (let i = upto; i > f.at; i--) if (f.lines[i] && f.t - f.said > 1.7) { const c = $('caption'); c.children[0].textContent = longDate(i); c.children[1].textContent = f.lines[i]; c.hidden = false; f.said = f.t; break; }
    f.at = upto;
  }
  const where = f.from + p * (f.to - f.from); isle.go({ a: where / 365 * TAU + .45, d: isle.fit(pad()), el: isle.tilt() }, 1.6);
  if (f.sweep) isle.setHour(7.5 + 13.5 * p ** 1.4);
  if (f.t > f.secs + 1.6 && mode !== 'film') stop();
}
function stop() { const f = film; if (!f) return; film = null; isle.quick = false; isle.bounce(); $('caption').hidden = true; isle.setHour(f.sweep ? 21 : hourNow()); if (mode !== 'hero') { $('tag').hidden = true; $('bar').hidden = false; refresh(); home(); } f.done?.(); }
const pad = () => mode === 'hero' && !narrow() ? 1.17 : 1;
const playSim = () => { isle.whole(.4, { d: isle.fit(pad()) }); if (calm) { isle.setHour(17.4); isle.show(sim); } play(sim, { secs: 15, sweep: true }); };
function playMine() { const lines = {}; for (const i in isl.days) if (isl.days[i].line) lines[i] = isl.days[i].line; const n = year() - isl.start + 1; play(plots(), { from: isl.start, to: year(), secs: Math.min(60, Math.max(4, n * .45)), lines }); }

// ---- Riding through the year
const story = (i, v, t = today()) => v?.kind !== undefined ? `${SIZES[v.size - 1]} ${DAYS[v.kind]} day.` : v === 'wild' ? 'Nothing was built, so trees grew.' : v === 'meadow' ? 'Before this island began.' : i > t ? `Opens in ${i - t} ${i - t === 1 ? 'day' : 'days'}.` : 'Still open to build on.';
const keys = new Set(); let riding = false, told = '', thumb = null; const coarse = matchMedia('(pointer: coarse)').matches;
function mount() {
  if (film) { const f = film; film = null; isle.quick = false; $('caption').hidden = true; f.done?.(); } closeAll(); riding = true; told = ''; keys.clear(); thumb = null; for (const id of ['hero', 'top', 'bar', 'tag']) $(id).hidden = true; $('hud').hidden = false; $('near').hidden = true;
  if (mode === 'hero') { isle.show(sim); isle.setHour(16.6); } const day = mode === 'hero' ? 74 : Math.max(0, year()); isle.goal.sun = isle.view.sun = PLOTS[day].a + 2.2; isle.ride(true, PLOTS[day].m * Math.PI / 6); isle.bike.first = false; drive(false);
  $('help').textContent = coarse ? 'Hold anywhere to pedal, slide to steer, pull down to brake' : 'Arrow keys to ride, Shift to sprint, V to switch view, Esc to leave'; $('help').classList.remove('gone'); setTimeout(() => $('help').classList.add('gone'), 9000);
}
function dismount() { if (!riding) return; riding = false; $('hud').hidden = true; isle.ride(false); isle.setHour(mode === 'hero' ? 17.4 : hourNow()); if (mode === 'hero') { $('hero').hidden = $('tag').hidden = false; isle.whole(.5, { d: isle.fit(pad()) }); frameView(); } else { $('top').hidden = $('bar').hidden = false; refresh(); home(); } Object.assign(isle.view, isle.goal); }
function drive(auto) { $('auto').setAttribute('aria-pressed', auto); $('auto').textContent = auto ? 'I’ll ride' : 'Ride for me'; if (auto) isle.bike.tour((Math.atan2(isle.bike.x, -isle.bike.z) + TAU) % TAU); else isle.bike.route = null; }
function pedal() {
  const k = (...c) => c.some(x => keys.has(x)), I = isle.bike.in; I.go = (k('ArrowUp', 'KeyW') ? 1 : 0) - (k('ArrowDown', 'KeyS', 'Space') ? 1 : 0); I.turn = (k('ArrowRight', 'KeyD') ? 1 : 0) - (k('ArrowLeft', 'KeyA') ? 1 : 0); I.fast = k('ShiftLeft', 'ShiftRight');
  if (thumb) { const x = Math.max(-1, Math.min(1, thumb.dx / 48)), y = thumb.dy / 48; I.turn = Math.abs(x) < .12 ? 0 : x * Math.abs(x) ** .4; I.go = y > .6 ? -1 : 1; I.fast = y < -1.6; } if ((I.go || I.turn) && isle.bike.route) drive(false);
  const place = isle.bike.place(), n = isle.bike.nearest ?? 0, close = isle.bike.near()[1] < 1.02, id = place + (close ? n : ''); if (id === told) return; told = id; $('street2').textContent = place; $('near').hidden = !close; if (!close) return;
  const v = mode === 'hero' ? sim[n] : isle.days[n]; $('nearWhat').textContent = `${longDate(n)}. ${mode === 'hero' && v === 'wild' ? 'Nothing was built, so trees grew.' : story(n, v)}`; $('nearLine').textContent = mode === 'hero' ? '' : isl.days[n]?.line || '';
}
addEventListener('keydown', e => { if (!riding) return; if (e.code === 'Escape') { e.stopImmediatePropagation(); return dismount(); } if (e.code === 'KeyV') isle.bike.first = !isle.bike.first; if (/^(Arrow|Key[WASD]|Space|Shift)/.test(e.code)) { if (e.target.tagName === 'BUTTON' && e.code === 'Space') return; keys.add(e.code); e.preventDefault(); e.stopImmediatePropagation(); } }, true);
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); thumb = null; });
$('sea').addEventListener('pointerdown', e => { if (!riding || thumb) return; $('sea').setPointerCapture(e.pointerId); thumb = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; const s = $('stick'); s.hidden = false; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.setProperty('--x', '0px'); s.style.setProperty('--y', '0px'); });
$('sea').addEventListener('pointermove', e => { if (!thumb || e.pointerId !== thumb.id) return; thumb.dx = e.clientX - thumb.x; thumb.dy = e.clientY - thumb.y; const q = Math.min(1, 42 / (Math.hypot(thumb.dx, thumb.dy) || 1)); $('stick').style.setProperty('--x', thumb.dx * q + 'px'); $('stick').style.setProperty('--y', thumb.dy * q + 'px'); });
for (const t of ['pointerup', 'pointercancel']) $('sea').addEventListener(t, e => { if (thumb && e.pointerId === thumb.id) { thumb = null; $('stick').hidden = true; } });
$('ride').onclick = $('tryRide').onclick = mount; $('leave').onclick = dismount; $('auto').onclick = () => { drive($('auto').getAttribute('aria-pressed') !== 'true'); $('auto').blur(); }; $('eyes').onclick = () => { isle.bike.first = !isle.bike.first; $('eyes').blur(); };

// ---- Street sign for one day
function show(i, fly = true) {
  if (film || riding || i < 0) return; if (!$('check').hidden) endCheck(); $('sheet').hidden = true; picked = i; const P = PLOTS[i], v = mode === 'hero' ? sim[i] : plots()[i], d = mode === 'hero' ? null : isl.days[i], t = today();
  $('no').textContent = P.d; $('street').textContent = MONTHS[P.m] + ' Avenue'; const wk = dateOf(i).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
  $('what').textContent = `${wk}. ${story(i, v)}`;
  $('line').textContent = d?.line || ''; $('edit').hidden = !open(i); $('edit').textContent = d ? 'Change this day' : 'Build this day';
  $('prev').disabled = i === 0; $('next').disabled = i === 364; $('sign').hidden = false; if (mode === 'hero') return $('sign').hidden = true; if (fly) isle.focus(i); frameView();
}

// ---- Check-in
function startCheck(day) {
  closeAll(); $('bar').hidden = true; const days = [today(), today() - 1, today() - 2].filter(open), d = isl.days[day];
  draft = { day, kind: d?.kind ?? null, size: d?.size ?? 2 }; const name = i => i === today() ? 'Today' : i === today() - 1 ? 'Yesterday' : dateOf(i).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
  if (!pics) { pics = isle.portraits(); }
  const radio = (group, value, on, label, pic) => { const input = el('input', { type: 'radio', name: group, value, checked: on, required: group === 'kind' }); return el('label', {}, input, ...(pic ? [pic] : []), pic ? el('span', { textContent: label }) : label); };
  $('which').hidden = days.length < 2; $('which').replaceChildren($('which').firstElementChild, ...days.map(i => radio('day', i, i === day, name(i) + (isl.days[i] ? ' ✓' : ''))));
  $('kindsLegend').textContent = day === today() ? 'What was today mostly about?' : `What was ${name(day)} mostly about?`;
  const face = (k, z) => { const c = pics[k * 3 + z - 1], o = el('canvas', { width: c.width, height: c.height }); o.getContext('2d').drawImage(c, 0, 0); return o; };
  $('kinds').replaceChildren($('kindsLegend'), ...KINDS.map((k, n) => radio('kind', n, n === draft.kind, k, face(n, draft.size))));
  $('sizes').replaceChildren($('sizes').firstElementChild, ...SIZES.map((s, n) => radio('size', n + 1, n + 1 === draft.size, s)));
  $('words').value = d?.line || ''; $('hide').checked = !!d?.hidden; $('hideBox').hidden = !isl.open; $('checkErr').hidden = true; $('save').disabled = false;
  $('wordsNote').textContent = isl.open ? 'Everyone can read this unless you keep it private.' : 'Encrypted in your browser. Only your private link can read it.';
  $('save').textContent = d ? 'Save changes' : 'Build it'; $('check').hidden = false; isle.focus(day, narrow() ? { el: .62, d: 44 } : { el: .5 }); frameView();
}
function endCheck(saved) { $('check').hidden = true; $('bar').hidden = false; if (!saved) { draft = null; refresh(); } }
$('check').addEventListener('change', e => {
  const { name, value } = e.target; if (name === 'day') return startCheck(+value); if (name !== 'kind' && name !== 'size') return; draft[name] = +value;
  if (name === 'size') $('kinds').querySelectorAll('canvas').forEach((c, k) => c.getContext('2d').drawImage(pics[k * 3 + draft.size - 1], 0, 0));
  if (draft.kind !== null) isle.one(draft.day, { kind: draft.kind, size: draft.size });
});
$('check').addEventListener('submit', async e => {
  e.preventDefault(); if (!draft || draft.kind === null) return; const { day, kind, size } = draft, line = $('words').value.trim().replace(/\s+/g, ' '), hidden = !!isl.open && $('hide').checked; $('save').disabled = true; $('checkErr').hidden = true;
  try {
    const plain = isl.open && !hidden; await api('PUT', 'day', { day, kind, size, sealed: line && !plain ? await vault.seal(line) : null, line: line && plain ? line : null });
    const first = !Object.keys(isl.days).length; isl.days[day] = { kind, size, line, hidden }; draft = null; endCheck(true); refresh(); show(day, false); isle.focus(day);
    toast(first ? 'Your first building is up.' : `${PLOTS[day].d} ${MONTHS[PLOTS[day].m]} is built.`);
  } catch (err) { $('save').disabled = false; $('checkErr').hidden = false; $('checkErr').textContent = err.message === 'locked' ? 'That day is locked now. You can build up to two days back.' : why(err, 'That didn’t save. Check your connection and try again.'); }
});

// ---- Sheets
function sheet(title, ...body) { closeAll(); $('bar').hidden = true; $('sheetT').textContent = title; $('sheetB').replaceChildren(...body); $('sheet').hidden = false; $('sheet').scrollTop = 0; $('sheetT').focus(); frameView(); }
const p = (t, c = '') => el('p', { textContent: t, className: c }), btn = (t, f, c = 'plain') => el('button', { type: 'button', textContent: t, className: c, onclick: f }), stack = (...b) => el('div', { className: 'stack' }, ...b);
const secretLink = () => `${location.origin}/#k=${vault.secret}`, copySecret = () => copy(secretLink(), 'Private link copied. Keep it somewhere safe.');
// Phones get their own share menu. Anything else copies.
const canSend = () => !!navigator.share && matchMedia('(pointer: coarse)').matches;
const send = () => navigator.share({ title: 'My private 365 link', url: secretLink() }).catch(e => { if (e.name !== 'AbortError') copySecret(); });
const keep = c => canSend() ? [btn('Send my private link to myself', send, c), btn('Copy my private link', copySecret)] : [btn('Copy my private link', copySecret, c)];
// The code holds the private link, so it is drawn here in the browser and only when asked for (people post pictures of their island).
function devices(back) {
  const { data, size } = encode(secretLink(), { ecc: 'M', border: 4 }), c = el('canvas', { className: 'qr', width: size * 8, height: size * 8 }), x = c.getContext('2d');
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'QR code of your private link'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#142a52'; data.forEach((row, j) => row.forEach((on, i) => on && x.fillRect(i * 8, j * 8, 8, 8)));
  sheet('Open on another device', p('Scan this with the other device’s camera. It opens this same island there.'), c, p('Keep it to yourself. Anyone who scans it can change or delete your island.', 'soft'), stack(...keep('plain'), btn('Back', back)));
}
function reminder() {
  const at = dateOf(Math.max(0, today())), d = at.toISOString().slice(0, 10).replace(/-/g, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//365//island//EN', 'BEGIN:VEVENT', `UID:365-${isl.id}@island`, `DTSTAMP:${d}T000000Z`, `DTSTART:${d}T210000`, `DTEND:${d}T210500`, 'RRULE:FREQ=DAILY;UNTIL=20271231T235959', 'SUMMARY:Build today on 365', `DESCRIPTION:${location.origin}`, `URL:${location.origin}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Build today on 365', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  save(new Blob([ics], { type: 'text/calendar' }), '365-reminder.ics'); toast('Open the file to add a 9 PM reminder to your calendar.');
}
function save(blob, name) { const u = URL.createObjectURL(blob), a = el('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
function ready() {
  const go = today() >= 0; sheet('Your island is ready', p('This private link is the only way back in. There’s no account or password, so save it before you do anything else.'),
    stack(...keep('gold'), btn('Open on another device', () => devices(ready)), btn('Add a 9 PM reminder', reminder), btn(go ? 'Build today' : 'Look around', () => go ? startCheck(today()) : (closeAll(), home()))));
}
async function share() {
  const t = today(), img = el('img', { alt: 'Your island as a picture' }), mine = own(), link = mine ? `${location.origin}/${isl.slug || 'i/' + isl.id}` : location.origin + location.pathname;
  sheet(mine ? 'Share your island' : 'Share this island', img, p(!mine ? 'Anyone with the link can visit.' : isl.open ? 'Anyone with the link sees your buildings and every line you haven’t kept private.' : 'Anyone with the link sees your buildings. Your lines stay private.'));
  await document.fonts.load('600 90px "Barlow Condensed"'); const c = isle.still2d(1600, 1200, { a: isle.goal.a }), x = c.getContext('2d'); x.fillStyle = '#fff'; x.shadowColor = 'rgba(4,30,50,.5)'; x.shadowBlur = 18; x.textBaseline = 'top';
  x.font = '600 104px "Barlow Condensed"'; x.fillText($('day').textContent, 64, 52); x.font = '600 40px Barlow'; x.fillText($('tally').textContent, 68, 166); x.textAlign = 'right'; x.font = '600 34px Barlow'; x.fillText(location.host, 1536, 1120);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .93)); img.src = URL.createObjectURL(blob); const name = `365-day-${Math.max(0, Math.min(365, t + 1))}.jpg`, file = new File([blob], name, { type: 'image/jpeg' });
  const can = navigator.canShare?.({ files: [file] }) && matchMedia('(pointer: coarse)').matches;
  $('sheetB').append(stack(btn(can ? 'Share picture' : 'Download picture', () => can ? navigator.share({ files: [file] }).catch(() => {}) : save(blob, name), 'gold'), btn('Copy link', () => copy(link, 'Link copied.'))));
}
function menu() {
  const li = t => el('li', { textContent: t }), del = btn('Delete my island', async () => {
    if (del.dataset.sure !== '1') { del.dataset.sure = '1'; del.textContent = 'Delete everything for good?'; return; }
    try { await api('DELETE', 'island'); store.set('key', null); location.href = '/'; } catch (e) { toast(why(e, 'That didn’t work. Check your connection and try again.')); }
  }, 'plain bad');
  sheet('How it works', el('ul', {}, li('Each day has one plot. You choose what the day was mostly about and how big it was.'), li('You can build today and the two days before it. After that a day locks.'), li('Days you miss grow trees. Every month has its own woods.'), li('The lighthouse points at today.')),
    stack(btn('Replay my year', playMine), btn('Open on another device', () => devices(menu)), ...keep('plain'), btn('Add a 9 PM reminder', reminder)), el('hr'), stack(del), el('p', { className: 'soft', textContent: 'Materials and skies: Poly Haven (CC0).', style: 'margin:14px 0 0' }));
}

// ---- Start and load
async function begin() {
  const b = $('start'); if (store.get('key')) return location.href = '/'; b.disabled = true; $('build').disabled = true;
  try {
    const v = await unlock(fresh()); vault = v; const start = Math.min(364, Math.max(0, today())), r = await api('POST', 'island', { start });
    if (!store.set('key', v.secret)) toast('This browser won’t remember you. Copy your private link.');
    if (location.pathname !== '/') history.replaceState(null, '', '/'); isl = { id: r.id, start: r.start, open: 0, days: {} }; film = null; isle.quick = false; $('caption').hidden = true; isle.setHour(hourNow()); setMode('own');
    // The demo city clears away and leaves bare land.
    const now0 = isle.days.slice(); let n = 364; const clear = () => { for (let k = 0; k < (calm ? 365 : 9) && n >= 0; k++, n--) now0[n] = null; isle.show(now0); if (n >= 0) requestAnimationFrame(clear); else { refresh(); home(); ready(); } }; clear();
  } catch (e) { vault = null; $('startNote').textContent = e.message === 'slow' ? 'Too many new islands from your network. Try again in a minute.' : 'That didn’t work. Check your connection and try again.'; toast($('startNote').textContent); }
  b.disabled = $('build').disabled = false;
}
async function load() {
  if (params.has('film')) return shoot();
  const h = /^#k=([\w-]{22})$/.exec(location.hash)?.[1]; const old = store.get('key');
  if (h) { if (!old || old === h || confirm('Switch this browser to the island in this link? You can return to your current one with its own private link.')) store.set('key', h); history.replaceState(null, '', '/' + location.search); }
  const path = location.pathname.replace(/^\/(i\/)?/, '').replace(/\/$/, '').toLowerCase(), key = store.get('key');
  if (path) {
    try { const v = await api('GET', 'view/' + encodeURIComponent(path)); isl = { ...v, days: Object.fromEntries(v.days.map(d => [d.day, d])) }; setMode('view'); isle.setHour(hourNow()); refresh(true); home(); document.title = `${v.name ? v.name + '’s island' : 'An island'} on 365`; return; }
    catch (e) { if (e.status === 404 || e.status === 400) toast('There’s no island at that link.'); else return offline(e); history.replaceState(null, '', '/'); }
  }
  if (valid(key)) {
    try {
      vault = await unlock(key); const v = await api('GET', 'island'), days = {}; for (const d of v.days) days[d.day] = { kind: d.kind, size: d.size, line: d.line || (d.sealed ? await vault.open(d.sealed) : ''), hidden: !!d.sealed };
      isl = { ...v, days }; setMode('own'); isle.setHour(hourNow()); refresh(true); home(); return;
    } catch (e) { if (e.status === 404) { store.set('key', null); vault = null; toast('That island was deleted, or the link is incomplete.'); } else return offline(e); }
  }
  setMode('hero'); if (!$('toast').hidden || calm) { isle.setHour(17.4); isle.show(sim); isle.whole(.5, { d: isle.fit(pad()) }); } playSimIfMoving();
}
const playSimIfMoving = () => { if (!calm) playSim(); };
function offline(e) { sheet('Couldn’t reach your island', p('Nothing is lost. ' + why(e, 'Check your connection and try again.')), stack(btn('Try again', () => location.reload(), 'gold'))); }

$('start').onclick = begin; $('watch').onclick = playSim; $('replay').onclick = playMine; $('share').onclick = share; $('menu').onclick = menu;
$('build').onclick = () => own() ? startCheck(today()) : store.get('key') ? location.href = '/' : begin();
$('edit').onclick = () => startCheck(picked); $('prev').onclick = () => show(picked - 1); $('next').onclick = () => show(picked + 1);
$('signX').onclick = $('checkX').onclick = $('sheetX').onclick = () => { closeAll(); if (isl) home(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { if (film && mode !== 'hero') stop(); else if (mode !== 'hero') { closeAll(); home(); } } if (!$('sign').hidden && !e.target.closest?.('input,textarea')) { if (e.key === 'ArrowLeft' && picked > 0) show(picked - 1); if (e.key === 'ArrowRight' && picked < 364) show(picked + 1); } });

$('sea').classList.add('wait');
try { isle = await Island.make($('sea'), { still: calm }); $('load').hidden = true; $('sea').classList.remove('wait'); } catch (e) { $('load').hidden = true; console.error(e); document.body.append(el('p', { textContent: /missing/.test(e.message) ? 'Part of the island didn’t load. Check your connection and reload.' : '365 needs WebGL, which this browser has turned off.', style: 'position:fixed;inset:auto 16px 40px;text-align:center' })); throw e; }
isle.onpick = i => { if (film && mode !== 'hero') return stop(); if (mode === 'hero' || !$('check').hidden) return; if (i < 0) { if (!$('sign').hidden) { closeAll(); home(); } return; } show(i); };
document.fonts.load('600 40px "Barlow Condensed"').then(() => { isle.drawNumbers(); isle.drawNames(); });
addEventListener('hashchange', () => { if (location.hash.startsWith('#k=')) location.reload(); });
addEventListener('resize', () => { isle.resize(); if (riding) return; if (!film && mode !== 'hero' && picked < 0 && $('check').hidden) home(); else frameView(); });
let last = performance.now(), idle = 0;
const tick = ms => {
  requestAnimationFrame(tick); const real = (ms - last) / 1000, dt = Math.min(.05, real); last = ms; if (window.__hold) return;
  if (riding) pedal(); else if (film) roll(dt); else if (mode === 'hero' && !calm) isle.goal.a += dt * .035;
  isle.frame(dt, real);
};
requestAnimationFrame(tick);
setInterval(() => { if (film || riding || mode === 'hero' || !isl) return; isle.setHour(hourNow()); if (today() !== seenDay) { seenDay = today(); if ($('check').hidden) refresh(true); } }, 30000);
// ?film: the launch clip, stepped one frame at a time by tools/film.mjs
function shoot() {
  window.__hold = true; mode = 'film'; document.body.classList.add('live', 'film'); $('top').hidden = false; $('day').textContent = 'Day 0 of 365'; $('tally').textContent = 'One day, one plot of land'; isle.pinned = true; isle.soft = 1;
  let t = +(params.get('from') || 0), cut = false; isle.setHour(7.5); isle.whole(.4); Object.assign(isle.view, isle.goal); play(sim, { secs: 7.6, sweep: false }); film.t = -.7; $('tag').textContent = 'Simulated year';
  window.__step = dt => {
    t += dt; if (t < 9) { isle.setHour(7.5 + 9.7 * Math.min(1, t / 8.6)); roll(dt); return isle.frame(dt); }
    if (!cut) { cut = true; film = null; isle.show(sim); isle.quick = false; isle.setHour(17.1); isle.goal.sun = isle.view.sun = 5.75; isle.rideSun = undefined; isle.ride(true, 9 * Math.PI / 6, 5.6); isle.bike.tour(9 * Math.PI / 6); isle.beamOn = false; for (let i = 0; i < 110; i++) isle.bike.step(1 / 60); $('day').textContent = 'Then ride through it.'; $('tally').textContent = 'Every building is a day'; }
    isle.setHour(17.1 + 1.5 * ((t - 9) / 6) ** 1.3); if (t > 12.6) { $('day').textContent = 'Your 2027 as an island.'; $('tally').textContent = 'island-365.intelligentape.workers.dev'; } isle.frame(dt);
  };
}
load(); window.__365 = { story, isle, sim, PLOTS, get id() { return isl?.id; } };

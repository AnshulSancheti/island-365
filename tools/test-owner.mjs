// node e2e.mjs <d|m> <hero|start|fortnight|ride>
import { open } from './shot.mjs';
const D = '/home/intelligentape/.cache/365-look/', O = 'http://localhost:8365', zz = ms => new Promise(r => setTimeout(r, ms)), [, , size, part] = process.argv;
const [W, H] = size === 'm' ? [390, 844] : [1440, 900], b = await open(W, H, size === 'm' ? 2 : 1), ok = (n, v) => console.log(part, v ? 'ok  ' : 'FAIL', n);
const until = async (js, n = '') => { for (let i = 0; i < 80; i++) { if (await b.js(`!!(${js})`).catch(() => 0)) return; await zz(100); } console.log(part, 'TIMEOUT', n || js); };
const click = id => b.js(`document.getElementById('${id}').click();0`), txt = id => b.js(`document.getElementById('${id}').textContent`), shot = n => b.shot(D + size + n + '.png');
const at = async (iso, hour) => { await b.send('Page.navigate', { url: `${O}/?now=${iso}${hour ? '&hour=' + hour : ''}` }); await zz(150); await until(`window.__365 && (!document.getElementById('bar').hidden || !document.getElementById('hero').hidden)`, 'load ' + iso); };
const build = async (kind, sz, line) => { await click('build'); await b.js(`document.querySelector('[name=kind][value="${kind}"]').click();document.querySelector('[name=size][value="${sz}"]').click();document.getElementById('words').value=${JSON.stringify(line)};0`); };
try {
  if (part === 'ride') {
    await at('2026-12-30T12:00:00'); await click('tryRide'); await until(`!document.getElementById('hud').hidden`); const pos = () => b.js(`[__365.isle.bike.x,__365.isle.bike.z,__365.isle.bike.h].map(n=>+n.toFixed(3))`), p0 = await pos();
    if (size === 'm') { const T = (type, x, y) => b.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await T('touchStart', 200, 560); await zz(2600); await shot('11-ride'); const p1 = await pos(); ok('touch pedals', Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > .2); await T('touchMove', 246, 560); await zz(500); ok('sliding right turns right', (await pos())[2] > p1[2] + .1); await T('touchEnd'); }
    else { const K = (type, code) => b.send('Input.dispatchKeyEvent', { type, code, key: code, windowsVirtualKeyCode: 38 }); await K('keyDown', 'ArrowUp'); await zz(2600); await shot('11-ride'); const p1 = await pos(); ok('up arrow rides', Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > .2); await K('keyDown', 'ArrowLeft'); await zz(500); ok('left arrow turns left', (await pos())[2] < p1[2] - .1); await K('keyUp', 'ArrowLeft'); await K('keyUp', 'ArrowUp'); await K('keyDown', 'KeyV'); await zz(300); ok('V switches view', await b.js('__365.isle.bike.first')); await b.js(`__365.isle.bike.first=false;0`); }
    // Ride the whole tour at high speed without drawing, watching for buildings, trees and the shoreline
    const r = await b.js(`(()=>{window.__hold=true;const i=__365.isle,k=i.bike;k.x=-.07;k.z=-4.5;k.h=0;k.v=0;k.tour(0);let bad=0,slow=0,last=[k.x,k.z],far=0,off=0,n=0;const seen=new Set();for(let s=0;s<24000;s++){k.step(1/30);n++;const P=__365.PLOTS[k.nearest],c=Math.cos(P.a),q=Math.sin(P.a),lx=(k.x-P.x)*c+(k.z-P.z)*q,lz=(k.x-P.x)*q-(k.z-P.z)*c;const d=i.days[P.day];if(d&&d.kind!==3&&d.kind!==5&&Math.abs(lx)<Math.min(.42,P.width/2-.05)&&Math.abs(lz)<.43)bad++;if(Math.abs(lx)<P.width/2-.03&&Math.abs(lz)<.54)off++;far+=Math.hypot(k.x-last[0],k.z-last[1]);last=[k.x,k.z];if(s>300&&k.v<.05)slow++;seen.add(k.place())}window.__hold=false;return{bad,off,slow,far:Math.round(far*20),places:seen.size,nan:!isFinite(k.x)}})()`);
    console.log(part, JSON.stringify(r)); ok('tour never enters a building', r.bad === 0 && !r.nan); ok('tour stays on the streets', r.off < 140); ok('tour never gets stuck', r.slow < 60); ok('tour covers the island', r.places >= 13);
    await b.js(`document.getElementById('auto').click();0`); await zz(700); ok('street name shows', (await txt('street2')).length > 3); await click('leave'); await zz(900); ok('leaving returns to the start page', !(await b.js(`document.getElementById('hero').hidden`))); await shot('12-back');
  }
  if (part === 'hero') { await at('2026-12-30T12:00:00'); await zz(5000); await shot('1-hero'); await zz(11500); await shot('2-hero-end'); }
  if (part === 'start') {
    await at('2026-12-30T12:00:00', 11); await click('start'); await until(`!document.getElementById('sheet').hidden`); await zz(1800); await shot('3-ready'); ok('countdown', (await txt('tally')).includes('in 2 days')); ok('key', /^[\w-]{22}$/.test(await b.js(`localStorage.getItem('key')`)));
    await at('2027-01-01T21:00:00', 17.4); await zz(900); await click('build'); await zz(1800); await shot('4-check'); await click('checkX'); await build(0, 3, 'Shipped 365 <b>tonight</b> and posted day one.'); await zz(1800); await shot('5-preview'); await click('save'); await until(`!document.getElementById('sign').hidden`); await zz(1800); await shot('6-built');
    ok('line is plain text', (await txt('line')) === 'Shipped 365 <b>tonight</b> and posted day one.'); await at('2027-01-01T23:00:00'); ok('persists', (await txt('tally')).startsWith('1 built'));
    await at('2027-01-04T10:00:00'); await b.js(`__365.isle.onpick(0);0`); ok('locked after two days', await b.js(`document.getElementById('edit').hidden`)); await b.js(`__365.isle.onpick(1);0`); ok('day 2 still open', !(await b.js(`document.getElementById('edit').hidden`)));
  }
  if (part === 'fortnight') {
    await at('2027-01-01T12:00:00'); await click('start'); await until(`!document.getElementById('sheet').hidden`);
    for (const d of [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14]) { await at(`2027-01-${String(d).padStart(2, 0)}T20:00:00`); await build(d % 6, d % 3 + 1, 'Line for day ' + d); await click('save'); await until(`!document.getElementById('sign').hidden`, 'save ' + d); }
    await at('2027-01-14T21:30:00', 21.5); await zz(1800); await shot('7-fortnight'); ok('12 built, 2 wild', (await txt('tally')) === '12 built, 2 wild'); await click('share'); await until(`document.querySelector('#sheet .gold')`); await zz(900); await shot('8-share'); await click('sheetX');
    await click('replay'); await zz(3600); await shot('9-replay'); await until(`!document.getElementById('bar').hidden`, 'replay end'); ok('replay ends', true); await click('menu'); await zz(900); await shot('10-menu');
  }
  ok('no sideways scroll', await b.js(`document.documentElement.scrollWidth <= innerWidth`));
} catch (e) { console.log(part, 'ERR', e.message); }
if (b.logs.length) console.log(part, b.logs.slice(0, 6).join('\n')); b.close(); setTimeout(() => process.exit(), 500);

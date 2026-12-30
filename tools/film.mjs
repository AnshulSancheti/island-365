// node tools/film.mjs <name> <w> <h> [from] [to]   Renders the 15-second launch clip, or seconds from..to of it, from the local dev server.
import { spawn } from 'node:child_process'; import { mkdirSync } from 'node:fs'; import { open } from './shot.mjs';
const [, , name, w, h, from = 0, to = 15] = process.argv, FPS = 30, N = (to - from) * FPS, out = new URL('../launch/', import.meta.url).pathname; mkdirSync(out, { recursive: true });
const b = await open(+w, +h); await b.go('http://localhost:8365/?film&from=' + from); for (let i = 0; i < 150 && !(await b.js('!!window.__step')); i++) await new Promise(r => setTimeout(r, 100)); await b.js('document.fonts.ready.then(() => 0)');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}365-${name}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
ff.stdin.on('error', () => { console.log(name, 'FAILED: ffmpeg stopped'); b.close(); setTimeout(() => process.exit(1), 500); });   // never leave a browser behind
for (let i = 0; i < N; i++) { await b.js(`__step(${1 / FPS});0`); const { data } = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 94, optimizeForSpeed: true }); if (!ff.stdin.write(Buffer.from(data, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log(name, 'done', b.logs.slice(0, 3).join(' ')); b.close(); setTimeout(() => process.exit(), 500);

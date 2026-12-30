# 365

Your 2027 as an island with 365 plots. Each day you pick what it was mostly about and how big it was, and that gets built. Missed days grow trees. You can ride a bike through all of it.

- Run locally: `npm run dev`, then http://localhost:8365
- Pretend it is another day (local only): `?now=2027-03-14T21:00`, and `&hour=18.5` for the light
- Publish: `./deploy.sh`. The first run creates the D1 database and writes its id into `wrangler.jsonc`
- Make your own island public by name: `./feature.sh <public id> anshul Anshul`
- With the dev server running: `node tools/film.mjs wide 1920 1080` (launch clip), `node tools/card.mjs` (link preview), `node tools/test-owner.mjs <d|m> <hero|start|fortnight|ride>`, `node tools/test-visitor.mjs`

`src/layout.js` places the plots, `src/models.js` draws the buildings and trees, `src/materials.js` holds the photo textures, light and sea, `src/island.js` is the 3D scene, `src/cull.js` skips what the camera can't see, `src/trace.js` is the ray-traced shade and reflections, `src/post.js` is the glow and final colour, `src/bike.js` is the ride, `src/main.js` runs the page, `src/worker.js` is the server, `src/vault.js` makes the keys.

**Don't change `layout.js` ring sizes, or the kind numbers in `models.js`, after launch.** Saved days are stored as numbers that point into them.

The private link holds a secret that never leaves the browser. The server keeps a hash of a token made from it, and lines arrive encrypted. Only islands marked open by `feature.sh` store readable lines, which is why there is nothing to moderate. A lost private link cannot be recovered. It is also how people sync: opening it, or scanning its QR code, puts the same island on another device.

Each network gets 15 new islands and 300 server calls a minute (`ratelimits` in `wrangler.jsonc`).

Textures, skies and leaves in `public/m` are made by `tools/materials.py` from Poly Haven photos (CC0).

The code is under the [MIT license](LICENSE). The fonts, libraries and photos it includes keep their own, listed in [public/licenses.txt](public/licenses.txt).

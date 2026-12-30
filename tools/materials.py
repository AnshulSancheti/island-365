"""Packs CC0 photo materials and skies from Poly Haven into public/m. Downloads live in ~/.cache/365-look/tex/src.
Run: python3 tools/materials.py [download|materials|skies|leaves|water]"""
import math, os, random, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC = os.path.expanduser('~/.cache/365-look/tex/src/'); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/m/')
# name, how much of its own colour to keep (0 = grey, tinted by the model), target brightness, channel balance
LAYERS = [('leafy_grass', 1, .30, (.80, 1.12, .55)), ('coast_sand_01', 1, .62, (1.10, 1.0, .80)), ('clean_asphalt', .3, .27, (1, 1, 1)), ('concrete_pavement_02', .6, .56, (1, 1, 1)),
          ('large_red_bricks', 1, .42, (1, 1, 1)), ('white_stucco', 0, .86, (1, 1, 1)), ('concrete_wall_008', .1, .72, (1, 1, 1)), ('clay_roof_tiles_02', .9, .44, (1, 1, 1)),
          ('grey_roof_tiles_02', .8, .36, (1, 1, 1)), ('weathered_planks', .7, .5, (1.05, 1, .92)), ('corrugated_iron_02', .1, .7, (1, 1, 1)), ('bark_brown_02', .7, .36, (1.05, 1, .92)),
          ('leaves_forest_ground', .9, .34, (1, 1, 1)), ('rubberized_track', 0, .72, (1, 1, 1)), ('rock_boulder_dry', .6, .5, (1, 1, 1)), ('rectangular_paving', .7, .6, (1, 1, 1))]
SKIES = [('day', 'kloofendal_48d_partly_cloudy_puresky', .62), ('gold', 'kloppenheim_06_puresky', .5), ('dusk', 'belfast_sunset_puresky', .3), ('night', 'kloppenheim_02_puresky', .055)]
N = 512
def fetch(u, f):
    if not os.path.exists(f): subprocess.run(['curl', '-sf', '-m', '80', '-A', 'Mozilla/5.0 (X11; Linux x86_64) asset-fetch/1.0', u, '-o', f])
    return f, os.path.exists(f)
def download():
    B = 'https://dl.polyhaven.org/file/ph-assets/'; jobs = []
    for n, *_ in LAYERS:
        for k, alts in (('c', ['diff', 'diffuse', 'col']), ('n', ['nor_gl']), ('r', ['rough'])): jobs.append([(f'{B}Textures/jpg/1k/{n}/{n}_{a}_1k.jpg', f'{SRC}{n}_{k}.jpg') for a in alts])
    for _, n, _ in SKIES: jobs.append([(f'{B}HDRIs/hdr/2k/{n}_2k.hdr', f'{SRC}{n}.hdr')])
    def one(alts):
        for a in alts:
            if fetch(*a)[1]: return None
        return alts[0][0]
    with ThreadPoolExecutor(14) as ex: print('missing:', [m for m in ex.map(one, jobs) if m])
def load(f, mode='RGB'): return np.asarray(Image.open(f).convert(mode).resize((N, N), Image.LANCZOS), np.float32) / 255
def materials():
    C, M = [], []
    for n, keep, bright, bal in LAYERS:
        c = load(f'{SRC}{n}_c.jpg'); g = c.mean(2, keepdims=True); c = g + (c - g) * keep; c *= np.array(bal, np.float32)
        low = np.asarray(Image.fromarray((c.mean(2) * 255).clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(90)), np.float32) / 255
        c = c * (1 - .7 + .7 * c.mean() / np.maximum(low, .05))[..., None]                       # flatten big blotches so repeats don't show
        c *= bright / c.mean(); C.append(c.clip(0, 1))
        m = load(f'{SRC}{n}_n.jpg'); m[..., 2] = load(f'{SRC}{n}_r.jpg', 'L'); M.append(m)
    for name, L, q in (('color', C, 80), ('relief', M, 84)): Image.fromarray((np.concatenate(L) * 255).round().astype('uint8')).save(f'{OUT}{name}.webp', quality=q, method=6)
def sky(job):
    out, n, level = job; W, H = 2048, 1024
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{SRC}{n}.hdr', '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'gbrpf32le', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(3, H, W); a = np.stack([a[2], a[0], a[1]], 2).copy()
    lum = a.mean(2); b = lum[:H // 2].reshape(H // 16, 8, W // 8, 8).mean((1, 3)); y, x = (int(v) * 8 + 4 for v in np.unravel_index(np.argmax(b), b.shape))
    a = np.roll(a, W // 2 - x, 1); up = a[:H // 2]; a *= level / np.median(up.mean(2)) * .62   # sun in the middle column
    a = a[:544]
    if out == 'night': a = a * .55 + np.median(a, 1, keepdims=True) * .45   # calm the sensor noise between the stars
    e = (np.clip(a, 0, 2) / 2) ** (1 / 2.2); e += (np.random.rand(*e.shape) - .5) / 255
    Image.fromarray((e.clip(0, 1) * 255).round().astype('uint8')).save(f'{OUT}sky-{out}.webp', quality=96 if out == 'night' else 86, method=6); return out, 'sun height', round(90 - y / H * 180, 1), 'horizon', (a[505:511].mean((0, 1))).round(3).tolist(), 'zenith', a[:60].mean((0, 1)).round(3).tolist()
def skies():
    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(sky, SKIES): print(*r)
def leaves():
    """Atlas of four cut-outs: leafy spray, pine spray, palm frond, grass tuft. Grey, so each season can tint it."""
    S = 1024; r = random.Random(4); im = Image.new('RGBA', (S * 2, S * 2), (0, 0, 0, 0))
    def leaf(d, x, y, a, l, w, v, vein=True):
        P = []; Q = []
        for i in range(9):
            t = i / 8; o = math.sin(t * math.pi) ** .8 * w * (1.15 - .4 * t); cx, cy = x + math.cos(a) * l * t, y + math.sin(a) * l * t
            P.append((cx - math.sin(a) * o, cy + math.cos(a) * o)); Q.append((cx + math.sin(a) * o, cy - math.cos(a) * o))
        d.polygon(P + Q[::-1], fill=(int(v * .97), v, int(v * .86), 255)); d.polygon(P + [(x, y)], fill=(int(v * .85), int(v * .9), int(v * .75), 255))
        if vein: d.line([(x, y), (x + math.cos(a) * l, y + math.sin(a) * l)], fill=(min(255, v + 26),) * 3 + (255,), width=3)
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
    twigs = [(k / 13 * 6.283 + r.gauss(0, .22), S * r.uniform(.2, .43)) for k in range(13)]
    for a, L in twigs: d.line([(S / 2, S / 2), (S / 2 + math.cos(a) * L, S / 2 + math.sin(a) * L)], fill=(92, 78, 60, 255), width=7)
    pts = []
    for a, L in twigs:
        for k in range(17): t = (k + r.random()) / 17; pts.append((L * (.12 + .88 * t), a + r.gauss(0, .1), r.choice((-1, 1)) * r.uniform(.35, 1.25)))
    r.shuffle(pts)
    for i, (q, a, e) in enumerate(pts): leaf(d, S / 2 + math.cos(a) * q, S / 2 + math.sin(a) * q, a + e, r.uniform(48, 74), r.uniform(13, 19), int(112 + 80 * i / len(pts) + r.uniform(-20, 30)))
    im.paste(c, (0, 0))
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
    def twig(x, y, a, L, depth):
        ex, ey = x + math.cos(a) * L, y + math.sin(a) * L; d.line([(x, y), (ex, ey)], fill=(110, 88, 66, 255), width=6 + depth * 4)
        if depth:
            for t in (.2, .36, .52, .68, .84):
                for s in (-1, 1): twig(x + math.cos(a) * L * t, y + math.sin(a) * L * t, a + s * .85, L * .46 * (1.15 - t * .7), depth - 1)
        for i in range(int(L / 4)):
            t = i / (L / 4)
            for s in (-1, 1): b = a + s * r.uniform(.5, .95); l = r.uniform(30, 48); v = r.randint(120, 225); px, py = x + math.cos(a) * L * t, y + math.sin(a) * L * t; d.line([(px, py), (px + math.cos(b) * l, py + math.sin(b) * l)], fill=(int(v * .9), v, int(v * .88), 255), width=5)
    twig(S / 2, S - 40, -math.pi / 2, S * .82, 1); im.paste(c, (S, 0))
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
    for i in range(64):
        t = i / 64; y = S - 20 - t * (S - 60); l = 330 * math.sin(min(1, t * 1.5 + .16) * math.pi / 2) * (1 - t ** 4 * .75)
        for s in (-1, 1): leaf(d, S / 2, y, -math.pi / 2 + s * (1.15 - .55 * t) + r.gauss(0, .05), l * r.uniform(.9, 1.05), 11, r.randint(140, 225), False)
    d.line([(S / 2, S), (S / 2, 60)], fill=(190, 186, 130, 255), width=13); im.paste(c, (0, S))
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
    for i in range(120):
        x = S / 2 + r.gauss(0, 95); lean = r.gauss((x - S / 2) / 900, .15); h = r.uniform(.4, .93) * S; v = int(100 + 110 * i / 120 + r.uniform(-15, 25)); P = []; Q = []
        for k in range(8): t = k / 7; w = 11 * (1 - t) + 1; cx = x + math.sin(lean) * h * t * (1 + t * .6); P.append((cx - w, S - h * t)); Q.append((cx + w, S - h * t))
        d.polygon(P + Q[::-1], fill=(int(v * .95), v, int(v * .72), 255))
    im.paste(c, (S, S))
    a = np.asarray(im.resize((S, S), Image.LANCZOS), np.float32); al = a[..., 3:] / 255; fill = np.array([150, 160, 130], np.float32); rgb = np.where(al > .02, a[..., :3], fill)
    Image.fromarray(np.concatenate([rgb, a[..., 3:]], 2).clip(0, 255).astype('uint8')).save(OUT + 'leaves.webp', quality=82, alpha_quality=90, method=6, exact=True)
def water():
    """One tile of wind-driven sea from a Phillips spectrum: slope x, slope y, height."""
    n = 512; rng = np.random.default_rng(3); k = np.fft.fftfreq(n, 1 / n); kx, ky = np.meshgrid(k, k); K = np.hypot(kx, ky); K[0, 0] = 1; wind = np.array([.86, .5])
    P = np.exp(-1 / (K * .16) ** 2) / K ** 3.6 * (.25 + ((kx * wind[0] + ky * wind[1]) / K) ** 2) * np.exp(-(K / 170) ** 2); P[0, 0] = 0
    H = (rng.normal(size=(n, n)) + 1j * rng.normal(size=(n, n))) * np.sqrt(P); f = lambda q: np.real(np.fft.ifft2(q)); h, sx, sy = f(H), f(1j * kx * H), f(1j * ky * H)
    s = 3.2 * max(sx.std(), sy.std()); o = np.stack([sx / s, sy / s, h / (3.2 * h.std())], 2) * .5 + .5
    Image.fromarray((o.clip(0, 1) * 255).round().astype('uint8')).save(OUT + 'water.webp', quality=90, method=6)
if __name__ == '__main__':
    os.makedirs(SRC, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    for step in sys.argv[1:] or ['download', 'materials', 'skies', 'leaves', 'water']: globals()[step]()

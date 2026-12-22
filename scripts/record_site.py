"""Records a walk down a public site's home page as a silent, looping clip for the CV.

    py -3.12 scripts/record_site.py ginx-estudio            # writes .webm, .mp4 and .webp to public/assets/projects
    py -3.12 scripts/record_site.py ginx-estudio --draft D  # 5 fps, stills only, into folder D

Needs Google Chrome, ffmpeg, and `playwright` and `pillow` for Python.

Every frame is rendered on its own: the page's clock is stopped and moved 1/FPS s at a time, together
with the scroll and the CSS transitions, so a slow computer gives the same smooth clip at the real speed.

Private data never reaches a frame: matching text is swapped for filler before it is blurred, and faces
are blurred inside the image files as they load. An unknown photo or a leftover match stops the recording.
"""
import argparse
import base64
import datetime
import io
import math
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from PIL import Image, ImageDraw, ImageFilter
from playwright.sync_api import sync_playwright

WIDTH, HEIGHT, FPS = 1200, 750, 30
LOOP_FADE = 0.4  # seconds: the end dissolves into the first frame, so the loop has no hard cut
HEADER = 69  # the sticky header of Ginx and SOS
ALIGN_HEADER = 109
OUT = Path(__file__).resolve().parent.parent / 'public' / 'assets' / 'projects'

# Phones, e-mails and prices: hidden on every site.
PRIVATE = [r'\+?\(?\d{2,3}\)?[ -]\d{3,4}[ -]\d{4}', r'[\w.+-]+@[\w.-]+\w', r'\$\s?\d[\d,.]*']

# A stop is (selector, which match, pixels left above it, seconds to get there, seconds to stay).
# A selector of None is the end of the page. `wheel_at` is the second of a wheel gesture at the top, for a
# page that answers it with a film; `start` has to leave time for that film. `settled` starts with the entrance
# animations already done, so the poster has the headline.
SITES = {
    'ginx-estudio': {
        'url': 'https://ginxestudio.com',
        'private': [r'\bGina\b'],
        'private_blocks': None,
        'start': 1.0,
        'stops': [
            ('#servicios', 0, HEIGHT, 6.0, 1.3),
            ('#servicios', 0, HEADER, 1.8, 0.7),
            ('#servicios', 0, -560, 2.0, 0.6),
            ('#paquetes', 0, HEADER, 1.8, 0.7),
            ('#paquetes', 0, -480, 1.7, 0.4),
            ('#galeria', 0, HEADER, 1.8, 0.7),
            ('#galeria', 0, -640, 2.0, 0.5),
            ('#galeria + .seccion', 0, HEADER, 1.7, 0.6),
            ('#cotiza', 0, HEADER, 1.5, 0.7),
            (None, 0, 0, 4.2, 1.6),
        ],
        # Boxes to blur in each photo, as fractions of its size: faces, and the children's names on the boxes.
        'photos': {
            'antifaz-mariposa': [(.26, .24, .78, .70)],
            'brazo-serpiente': [],
            'cajitas-nombres': [(.0, .05, .95, .85)],
            'corona-trenzas': [(.26, .22, .94, .64)],
            'espalda-mariposa': [],
            'flor-turquesa': [(.08, .05, .92, 1.0)],
            'gatita-morada': [(.0, -.1, 1.0, 1.0)],
            'kit-alcancia': [],
            'maquillaje-ojos': [(.06, .05, .96, .92)],
            'mariposa-azul': [(.28, .16, .78, .57)],
            'mariposa-hada': [(.30, .24, .82, .75)],
            'mariposa-lila': [(.28, .26, .86, .68)],
            'peinado-helado': [(.20, .68, .80, 1.1)],
            'pinata-estrella-arbol': [],
            'taller-mascotas': [],
            'taller-yesitos': [(.12, .10, .40, .52), (.50, .06, .76, .50)],
            'tiara-glitter': [(.08, .10, .94, .86)],
        },
    },
    'sos-sistemas': {
        'url': 'https://sossistemags.com',
        'private': [r'\bJavier\b', r'Syrah[^.]*?Aguascalientes'],
        'private_blocks': '.opinion',
        'start': 1.5,
        'stops': [
            *[('.historia h3', i, 300, 1.5, 0.45) for i in range(10)],
            ('#servicios', 0, HEADER, 1.6, 0.7),
            ('#trabajo', 0, HEADER, 2.2, 0.8),
            ('#trabajo', 0, -720, 1.8, 0.5),
            ('#como-funciona', 0, HEADER, 1.8, 0.5),
            ('#negocios', 0, HEADER, 1.5, 0.6),
            ('#opiniones', 0, HEADER, 2.0, 0.6),
            ('#contacto', 0, HEADER, 1.8, 0.6),
            (None, 0, 0, 2.2, 1.6),
        ],
        # Equipment only, no people.
        'photos': dict.fromkeys([
            'todo-en-uno-despues', 'todo-en-uno-antes', 'cableado-despues', 'cableado-antes', 'mac-abierta',
            'gpu-pasta-nueva', 'disipador-con-polvo', 'laptop-sin-teclado', 'bateria-nueva', 'ventilador-con-polvo',
            'laptop-retro', 'pc-retro-abierta', 'equipo-laboratorio',
        ], []),
    },
    'align-designs': {
        'url': 'https://aligndesignsllc.com/landing',
        'private': [],
        # By place and not by name: this file is public too. Addresses, developments, the owner and the client.
        'private_blocks': '#listings li div, #listings ul ~ p, #about div > div > div > div > p:first-child, #clients li span',
        'private_images': 'img[src*="/clients/"]',
        'crf': 45,  # its film weighs a lot, and it looks the same as at 40
        'settled': True,
        'wheel_at': 1.2,
        'start': 9.4,
        'stops': [
            ('#positioning', 0, ALIGN_HEADER, 1.8, 0.8),
            ('#style-studio', 0, ALIGN_HEADER, 1.7, 0.6),
            ('#style-studio', 0, -440, 1.5, 0.7),
            ('#work', 0, ALIGN_HEADER, 1.8, 0.5),
            ('#work', 0, -330, 1.4, 0.6),
            ('#studio', 0, 0, 1.7, 0.6),
            # The section is pinned while its cards move sideways; then it holds for 120 px and eases out over 256 more.
            ('#interior', 0, HEIGHT + 256 + 60, 5.0, 1.2),
            ('#interior', 0, ALIGN_HEADER, 2.4, 0.8),
            ('#tours', 0, ALIGN_HEADER, 1.7, 0.4),
            ('#tours', 0, -340, 1.4, 0.6),
            ('#listings', 0, ALIGN_HEADER, 1.5, 0.4),
            ('#about', 0, ALIGN_HEADER, 1.6, 0.7),
            ('#clients', 0, ALIGN_HEADER, 1.7, 0.4),
            ('#contact', 0, ALIGN_HEADER, 1.6, 0.6),
            (None, 0, 0, 1.6, 1.6),
        ],
        # Renders; the only person is a small figure between the two houses of `contact`.
        'photos': {
            **dict.fromkeys([
                'd-poster', 'style-warm-oak', 'style-dark-modern', 'style-classic-white', 'mediterranean-exterior',
                'mediterranean-living', 'mediterranean-kitchen', 'farmhouse-living', 'farmhouse-exterior', 'farmhouse-dining',
                'farmhouse-bath', 'spanish-kitchen', 'spanish-exterior', 'spanish-bedroom', 'multifamily-street',
                'multifamily-exterior', 'multifamily-building', 'studio-renderings', 'animation-poster', 'studio-tours',
                'studio-plans', 'interior', 'kitchen-white-open',
            ], []),
            'contact': [(.48, .65, .52, .78)],
        },
    },
}

# Swaps private text for filler of the same length and blurs it. The blur is part of the page, so it moves with it.
HIDE_TEXT = """({ patterns, blocks }) => {
  const re = new RegExp(patterns.join('|'), 'gi');
  const filler = (s) => s.replace(/[A-ZÁÉÍÓÚÑ]/g, 'N').replace(/[a-záéíóúñü]/g, 'e').replace(/[0-9]/g, 'n').replace(/[@$]/g, 'N');
  const cover = (text) => {
    const span = document.createElement('span');
    span.textContent = filler(text);
    span.style.filter = 'blur(5px)';
    return span;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const whole = blocks && node.parentElement.closest(blocks);
    if (whole) { if (node.data.trim()) node.replaceWith(cover(node.data)); continue; }
    const found = [...node.data.matchAll(re)];
    if (!found.length) continue;
    // One box, so a flex or grid parent still lays it out as the single text it was.
    const box = document.createElement('span');
    let at = 0;
    for (const m of found) {
      box.append(node.data.slice(at, m.index), cover(m[0]));
      at = m.index + m[0].length;
    }
    box.append(node.data.slice(at));
    node.replaceWith(box);
  }
}"""

LOAD_IMAGES = """async () => {
  await document.fonts.ready;
  for (const img of document.images) img.loading = 'eager';
  await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  for (const v of document.querySelectorAll('video:has(source)')) { v.preload = 'auto'; v.load(); }
}"""

# A <video> runs on its own clock, so play() only marks it and STEP moves it along with the page.
HOLD_VIDEOS = """(() => {
  const { pause } = HTMLMediaElement.prototype;
  HTMLMediaElement.prototype.play = function () {
    this.__on = true;
    queueMicrotask(() => this.dispatchEvent(new Event('playing')));
    return Promise.resolve();
  };
  HTMLMediaElement.prototype.pause = function () { this.__on = false; pause.call(this); };
})()"""

# Scroll-driven animations follow the scroll by themselves; the ones that run on time are paused and moved by hand.
STEP = """async ({ y, ms }) => {
  scrollTo({ top: y, behavior: 'instant' });
  const tick = () => new Promise((done) => { const c = new MessageChannel(); c.port1.onmessage = done; c.port2.postMessage(0); });
  await tick(); await tick();
  const seen = (window.__seen ??= new WeakSet());
  for (const a of document.getAnimations()) {
    if (a.timeline !== document.timeline) continue;
    if (!seen.has(a)) { seen.add(a); a.pause(); a.currentTime = 0; continue; }
    const next = a.currentTime + ms;
    if (next >= a.effect.getComputedTiming().endTime) a.finish(); else a.currentTime = next;
  }
  await Promise.all([...document.querySelectorAll('video')].filter((v) => v.__on).map(async (v) => {
    const next = v.currentTime + ms / 1000, over = next >= v.duration;
    const seeked = new Promise((done) => v.addEventListener('seeked', done, { once: true }));
    v.currentTime = !over ? next : v.loop ? next - v.duration : v.duration;
    await seeked;
    if (over && !v.loop) { v.__on = false; v.dispatchEvent(new Event('ended')); }
  }));
}"""


def blur_boxes(data: bytes, boxes) -> bytes:
    image = Image.open(io.BytesIO(data)).convert('RGB')
    w, h = image.size
    for x0, y0, x1, y1 in boxes:
        box = [round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)]
        size = (box[2] - box[0], box[3] - box[1])
        # Down to 7 cells across: the features are gone, not just softened.
        cells = image.crop(box).resize((7, max(1, round(7 * size[1] / size[0]))), Image.Resampling.BOX)
        smooth = cells.resize(size, Image.Resampling.BICUBIC)
        mask = Image.new('L', size, 0)
        ImageDraw.Draw(mask).ellipse([0, 0, *size], fill=255)
        image.paste(smooth, box[:2], mask.filter(ImageFilter.GaussianBlur(size[0] * 0.02)))
    out = io.BytesIO()
    image.save(out, 'PNG')
    return out.getvalue()


def scroll_path(page, site, fps):
    """The scroll position of every frame: eased from stop to stop."""
    y, path = 0.0, [0.0] * round(site['start'] * fps)
    end = page.evaluate('document.documentElement.scrollHeight - innerHeight')
    for selector, index, above, travel, stay in site['stops']:
        target = end if selector is None else page.evaluate(
            '([s, i]) => document.querySelectorAll(s)[i].getBoundingClientRect().top + scrollY', [selector, index]) - above
        target = max(0.0, min(target, end))
        steps = round(travel * fps)
        path += [y + (target - y) * (1 - math.cos(math.pi * i / steps)) / 2 for i in range(1, steps + 1)]
        path += [target] * round(stay * fps)
        y = target
    return path


def record(site, folder: Path, fps: int) -> int:
    patterns = PRIVATE + site['private']
    unknown = set()

    def photo(route):
        url = urlsplit(route.request.url)
        # Next.js serves its photos resized: the real file is in the query.
        path = parse_qs(url.query).get('url', [url.path])[0]
        name = re.sub(r'-\d+$', '', path.rsplit('/', 1)[-1].rsplit('.', 1)[0])
        if name not in site['photos']:
            unknown.add(name)
            return route.abort()
        boxes = site['photos'][name]
        if not boxes:
            return route.continue_()
        return route.fulfill(body=blur_boxes(route.fetch().body(), boxes), content_type='image/png')

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': WIDTH, 'height': HEIGHT}, locale='es-MX')
        page.route(re.compile(r'googletagmanager|google-analytics|doubleclick|google\.[a-z.]+/(ccm|rmkt|pagead)'), lambda route: route.abort())
        page.route(re.compile(r'/fotos/|/_next/image|/landing/(?!clients/).+\.(png|jpe?g|webp|avif)'), photo)
        page.add_init_script(HOLD_VIDEOS)
        page.clock.install()
        page.goto(site['url'], wait_until='networkidle')
        page.evaluate(LOAD_IMAGES)
        page.wait_for_function('[...document.querySelectorAll("video")].every((v) => v.readyState >= 3)')
        if site.get('private_images'):
            page.add_style_tag(content=f"{site['private_images']} {{ filter: blur(30px) !important }}")
        for block in filter(None, [*(site['private_blocks'] or '').split(', '), site.get('private_images')]):
            if not page.query_selector(block):
                raise SystemExit(f'The page changed, nothing to hide at: {block}')
        page.evaluate(HIDE_TEXT, {'patterns': patterns, 'blocks': site['private_blocks']})
        # A clock that is already past the target can't be paused at it, so aim a little ahead.
        page.clock.pause_at(datetime.datetime.fromtimestamp(page.evaluate('Date.now()') / 1000 + 2))
        cdp = page.context.new_cdp_session(page)
        path = scroll_path(page, site, fps)
        if site.get('settled'):
            page.evaluate("window.__seen = new WeakSet(document.getAnimations().filter((a) => a.playState === 'finished'))")
        # The stopped clock paints every 16 ms: a frame has to hold a whole number of those, or scripted motion stutters.
        tick = 16 * round(1000 / fps / 16)
        gesture = round(site['wheel_at'] * fps) if 'wheel_at' in site else None
        for i, y in enumerate(path):
            if i == gesture:
                page.mouse.move(2, HEIGHT / 2)  # at the edge, where it hovers nothing
                page.mouse.wheel(0, 120)
            page.clock.run_for(tick)
            page.evaluate(STEP, {'y': y, 'ms': 1000 / fps})
            shot = cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': 95, 'optimizeForSpeed': True})
            (folder / f'{i:05d}.jpg').write_bytes(base64.b64decode(shot['data']))
        left = re.findall('|'.join(patterns), page.evaluate('document.body.innerText'), re.IGNORECASE)
        browser.close()
    if unknown:
        raise SystemExit(f'Photos nobody has checked, add them to "photos": {sorted(unknown)}')
    if left:
        raise SystemExit(f'{len(left)} private texts were still on the page')
    return len(path)


def fade_to_start(folder: Path, frames: int):
    first, n = Image.open(folder / '00000.jpg').convert('RGB'), round(LOOP_FADE * FPS)
    for k in range(n):
        file = folder / f'{frames - n + k:05d}.jpg'
        Image.blend(Image.open(file).convert('RGB'), first, (k + 1) / (n + 1)).save(file, quality=95)


def encode(name: str, folder: Path, crf: int):
    source = ['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', str(folder / '%05d.jpg'), '-an',
              '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv']
    # JPEG stills are full range, and Chrome fails to decode a full-range VP9 on the graphics card.
    color = 'out_range=tv:out_color_matrix=bt709,format=yuv420p'
    # The MP4 is only for browsers without WebM, and H.264 needs a smaller frame to weigh the same.
    jobs = [
        subprocess.Popen([*source, '-vf', f'scale={color}', '-c:v', 'libvpx-vp9', '-crf', str(crf), '-b:v', '0', '-row-mt', '1', '-cpu-used', '2',
                          '-threads', '8', str(OUT / f'{name}.webm')]),
        subprocess.Popen([*source, '-vf', f'scale=960:-2:{color}', '-c:v', 'libx264', '-crf', '28', '-preset', 'slow',
                          '-movflags', '+faststart', str(OUT / f'{name}.mp4')]),
    ]
    if any([job.wait() for job in jobs]):
        raise SystemExit('ffmpeg failed')
    # The poster is the first frame, so the clip starts from it without a jump.
    Image.open(folder / '00000.jpg').save(OUT / f'{name}.webp', quality=82, method=6)


def main():
    args = argparse.ArgumentParser()
    args.add_argument('site', choices=SITES)
    args.add_argument('--draft', type=Path, help='folder for the stills; no video is made')
    args = args.parse_args()
    site = SITES[args.site]
    if args.draft:
        args.draft.mkdir(parents=True, exist_ok=True)
        print(record(site, args.draft, 5), 'stills')
        return
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        frames = record(site, folder, FPS)
        fade_to_start(folder, frames)
        encode(args.site, folder, site.get('crf', 40))
    print(f'{args.site}: {frames / FPS:.0f} s, ' + ', '.join(
        f"{ext} {(OUT / f'{args.site}.{ext}').stat().st_size / 1e6:.2f} MB" for ext in ('webm', 'mp4', 'webp')))


if __name__ == '__main__':
    main()

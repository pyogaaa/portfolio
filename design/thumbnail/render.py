# Render thumbnail HTML -> gambar HD.
# Setup sekali : pip install playwright pillow && playwright install chromium
# Jalankan     : python design/thumbnail/render.py   (atau: python render.py dari folder ini)
#
# Hasil:
#   portfolio-landscape.jpg -> ../../public/thumb/  (dipakai website, 2400x1260)
#   portfolio-portrait.png  -> folder ini (diunggah manual ke Instagram, 2160x2700)
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent.resolve()
PUBLIC = (HERE / ".." / ".." / "public").resolve()
THUMB = PUBLIC / "thumb"

SCALE = 2  # 2 = HD (resolusi dua kali lipat). Ubah ke 1 untuk ukuran biasa.

JOBS = [
    # html, lebar, tinggi, file hasil
    ("landscape.html", 1200, 630,  THUMB / "portfolio-landscape.jpg"),
    ("portrait.html",  1080, 1350, HERE / "portfolio-portrait.png"),
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for html, w, h, out in JOBS:
        out.parent.mkdir(parents=True, exist_ok=True)
        page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=SCALE)
        page.goto((HERE / html).as_uri())
        page.wait_for_timeout(400)
        png = page.screenshot()

        if out.suffix == ".jpg":
            # JPEG kualitas tinggi: file jauh lebih kecil dari PNG, aman untuk WhatsApp
            Image.open(BytesIO(png)).convert("RGB").save(out, quality=90, optimize=True, subsampling=0)
        else:
            out.write_bytes(png)

        size = Image.open(out).size
        print("OK", out.name, size, f"{out.stat().st_size // 1024} KB")
    browser.close()
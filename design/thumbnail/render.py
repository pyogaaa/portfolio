# Render thumbnail HTML -> PNG.
# Setup sekali : pip install playwright && playwright install chromium
# Jalankan     : python design/thumbnail/render.py   (atau: python render.py dari folder ini)
#
# Hasil:
#   portfolio-landscape.png -> ../../public/thumb/  (dipakai website)
#   portfolio-portrait.png  -> folder ini (diunggah manual ke Instagram)
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent.resolve()
PUBLIC = (HERE / ".." / ".." / "public").resolve()
THUMB = PUBLIC / "thumb"

JOBS = [
    ("landscape.html", 1200, 630,  THUMB / "portfolio-landscape.png"),
    ("portrait.html",  1080, 1350, HERE / "portfolio-portrait.png"),
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for html, w, h, out in JOBS:
        out.parent.mkdir(parents=True, exist_ok=True)
        page = browser.new_page(viewport={"width": w, "height": h})
        page.goto((HERE / html).as_uri())
        page.wait_for_timeout(400)
        page.screenshot(path=str(out))
        print("OK", out)
    browser.close()
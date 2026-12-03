"""Uso: python render.py "Título" "Subtítulo" "#tags" salida.png"""
import sys, pathlib
from playwright.sync_api import sync_playwright
t, s, tags, out = sys.argv[1:5]
html = (pathlib.Path(__file__).parent / "template.html").read_text()
html = html.replace("{{TITLE}}", t).replace("{{SUB}}", s).replace("{{TAGS}}", tags)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1080,"height":1920})
    pg.set_content(html); pg.screenshot(path=out); b.close()

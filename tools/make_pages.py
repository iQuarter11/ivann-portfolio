#!/usr/bin/env python3
"""Optional helper: (re)write the small page stubs in projects/ from data/projects.js.

The site needs no build step: every stub is the same shell, and assets/js/portfolio.js
fills it from the data file. This script only exists so that each page also has the
right static <title> and description for link previews and search engines.

    python3 tools/make_pages.py
"""
import json, re, html, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "data/projects.js").read_text()
projects = []
for m in re.finditer(r'slug:\s*"([^"]+)",\s*page:\s*"([^"]+)",\s*title:\s*"([^"]+)"', src):
    slug, page, title = m.groups()
    summ = re.search(r'summary:\s*\n?\s*"((?:[^"\\]|\\.)*)"', src[m.end():]).group(1)
    projects.append((slug, page, title, json.loads('"' + summ + '"')))

TPL = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | Ian Vann</title><meta name="description" content="{desc}"><meta name="theme-color" content="#f7f6f0"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="../style.css?v=flow-2"><link rel="icon" type="image/svg+xml" href="../assets/monogram.svg"><meta property="og:title" content="{title} | Ian Vann"><meta property="og:description" content="{desc}"><meta property="og:type" content="article"><meta property="og:image" content="{og}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title} | Ian Vann"><meta name="twitter:image" content="{og}"></head><body data-root="../"{dp}><a class="skip" href="#main">Skip to content</a><div class="wrap"><header class="nav site-header"><a class="brand" href="../" aria-label="Ian Vann home"><img class="brand-mark" src="../assets/monogram.svg" alt="IV" width="42" height="42"></a><nav class="navlinks" aria-label="Main navigation"><a href="../#intro">Intro</a><a href="../#projects">01 Projects</a><a href="../#experience">02 Experience</a><a href="../#about">03 About</a></nav></header><main id="main"><div id="case-study" class="case-study"><noscript><p class="note">This case study needs JavaScript to display. <a href="../">Return to the homepage</a>.</p></noscript></div></main><footer class="footer"><span>© Ian Vann</span><a href="https://www.linkedin.com/in/ian-vann/">LinkedIn ↗</a></footer></div><script src="../data/projects.js?v=2" defer></script><script src="../assets/js/portfolio.js?v=2" defer></script></body></html>
"""
BASE = "https://iquarter11.github.io/ivann-portfolio/"
for slug, page, title, summ in projects:
    thumb = root / "assets/projects" / slug / "thumb.jpg"
    og = BASE + (f"assets/projects/{slug}/thumb.jpg" if thumb.exists() else "assets/iv-social.png")
    (root / page).write_text(TPL.format(title=html.escape(title), desc=html.escape(summ), og=og, dp=f' data-project="{slug}"'))
    print("wrote", page)
(root / "projects/index.html").write_text(TPL.format(title="Project", desc="Engineering case studies by Ian Vann.", og=BASE + "assets/iv-social.png", dp=""))
print("wrote projects/index.html")

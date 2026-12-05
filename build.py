"""Vytvoří samostatné HTML stránky pro GitHub Pages ve složce docs."""
from html import escape
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "docs"
PAGES = (
    ("", "Domů", "home.html", "home.css", "GDR WORK s.r.o. – česká stavební firma. Revitalizace, rekonstrukce, pozemní stavby a vlastní řemeslné party."),
    ("services", "Služby", "fragments/services.html", "sections.css", "Stavební práce, izolace a oplechování potrubí. České a slovenské party pro jednotlivé etapy i celé stavby na generální dodávku."),
    ("projects", "Projekty", "fragments/projects.html", "sections.css", "Fotografie z realizací GDR WORK s.r.o."),
    ("about-us", "O nás", "fragments/about.html", "contact-about.css", "Seznamte se se stavební společností GDR WORK s.r.o. a oblastmi, na které se zaměřuje."),
    ("get-a-quote", "Kontakt", "fragments/contact.html", "contact-about.css", "Kontaktní údaje GDR WORK s.r.o. a poptávka stavebních prací nebo spolupráce."),
)


THANK_YOU = ("dekujeme", "Děkujeme", "fragments/thanks.html", "contact-about.css", "Kontakt na GDR WORK po odeslání poptávky stavebních prací nebo spolupráce.")


def build():
    SITE.mkdir(exist_ok=True)
    layout = (ROOT / "layout.html").read_text(encoding="utf-8-sig")
    for route, title, source, css, description in (*PAGES, THANK_YOU):
        base = "../" if route else "./"
        nav = []
        for path, label, *_ in PAGES:
            current = ' aria-current="page"' if path == route else ""
            nav.append(f'<a href="{base}{path + "/" if path else ""}"{current}>{label.upper()}</a>')
        content = (ROOT / source).read_text(encoding="utf-8-sig")
        if route == "get-a-quote":
            content += '\n<script defer src="{{base}}contact.js"></script>'
        page = layout.replace("{{main}}", content)
        values = {
            "nav": "\n".join(nav), "title": escape(title), "description": escape(description),
            "body_class": "inner-page" if route else "landing-page",
            "brand": '<strong>GDR</strong> work s. r.&nbsp;o.' if route else
                     '<img src="{{base}}assets/brand/gdr-work.png" width="286" height="134" alt="GDR WORK">',
            "css": css, "base": base, "public_url": "https://majkpowa.github.io/gdrwork-web-cz/",
        }
        for key, value in values.items():
            page = page.replace("{{" + key + "}}", value)
        if "{{" in page:
            raise ValueError(f"Nenahrazená proměnná v {source}")
        directory = SITE / route
        directory.mkdir(exist_ok=True)
        (directory / "index.html").write_text(page, encoding="utf-8")
    for name in ("site.js", "site.css", "home.css", "contact-about.css", "sections.css", "contact.js", "sections-gallery.js"):
        shutil.copyfile(ROOT / name, SITE / name)
    shutil.copytree(ROOT / "assets", SITE / "assets", dirs_exist_ok=True)
    (SITE / ".nojekyll").touch()


if __name__ == "__main__":
    build()

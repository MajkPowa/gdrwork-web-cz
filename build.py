"""Vytvoří samostatné HTML stránky pro GitHub Pages ve složce docs."""
from html import escape
import json
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "docs"
PUBLIC_DOMAIN = "gdrwork.cz"
PAGES = (
    ("", "Domů", "home.html", "home.css", "GDR WORK s.r.o. – česká stavební firma. Revitalizace, rekonstrukce, pozemní stavby a vlastní řemeslné party."),
    ("services", "Služby", "fragments/services.html", "sections.css", "Stavební práce, izolace a oplechování potrubí. České a slovenské party pro jednotlivé etapy i celé stavby na generální dodávku."),
    ("projects", "Projekty", "fragments/projects.html", "sections.css", "Fotografie z realizací GDR WORK s.r.o."),
    ("about-us", "O nás", "fragments/about.html", "contact-about.css", "Seznamte se se stavební společností GDR WORK s.r.o. a oblastmi, na které se zaměřuje."),
    ("get-a-quote", "Kontakt", "fragments/contact.html", "contact-about.css", "Kontaktní údaje GDR WORK s.r.o. a poptávka stavebních prací nebo spolupráce."),
)


THANK_YOU = ("dekujeme", "Děkujeme", "fragments/thanks.html", "contact-about.css", "Kontakt na GDR WORK po odeslání poptávky stavebních prací nebo spolupráce.")



def featured_projects(photos, home):
    cards = []
    for photo in photos:
        if home and not photo["homepage"]:
            continue
        slug = photo["id"]
        media = "{{base}}assets/realizace/" + slug
        title = escape(photo["title"])
        alt = escape(photo["alt"], quote=True)
        target = "{{base}}projects/#" + slug if home else media + ".webp"
        element_id = "" if home else f' id="{slug}"'
        cards.append(
            f'<figure class="gdr-reference-photo"{element_id}><a href="{target}"'
            + ('' if home else ' class="gdr-project-photo"')
            + f'><img src="{media}-sm.webp" srcset="{media}-sm.webp 680w, {media}.webp {photo["width"]}w"'
            + f' sizes="(max-width: 550px) 90vw, (max-width: 900px) 46vw, 32vw"'
            + f' width="{photo["width"]}" height="{photo["height"]}" alt="{alt}" loading="lazy" decoding="async"></a>'
            + f'<figcaption>{title}</figcaption></figure>'
        )
    return "\n".join(cards)


def build():
    SITE.mkdir(exist_ok=True)
    public_url = f"https://{PUBLIC_DOMAIN}/"
    layout = (ROOT / "layout.html").read_text(encoding="utf-8-sig")
    photos = json.loads((ROOT / "fragments/realizace.json").read_text(encoding="utf-8"))
    for route, title, source, css, description in (*PAGES, THANK_YOU):
        base = "../" if route else "./"
        nav = []
        for path, label, *_ in PAGES:
            current = ' aria-current="page"' if path == route else ""
            nav.append(f'<a href="{base}{path + "/" if path else ""}"{current}>{label.upper()}</a>')
        content = (ROOT / source).read_text(encoding="utf-8-sig")
        if route in ("", "projects"):
            content = content.replace("{{featured_photos}}", featured_projects(photos, home=not route))
        if route == "get-a-quote":
            content += '\n<script defer src="{{base}}contact.js"></script>'
        page = layout.replace("{{main}}", content)
        values = {
            "nav": "\n".join(nav), "title": escape(title), "description": escape(description),
            "body_class": "inner-page" if route else "landing-page",
            "brand": '<strong>GDR</strong> work s. r.&nbsp;o.' if route else
                     '<img src="{{base}}assets/brand/gdr-work.png" width="286" height="134" alt="GDR WORK">',
            "css": css, "base": base, "public_url": public_url,
            "canonical": public_url + (route + "/" if route else ""),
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
    (SITE / "CNAME").write_text(PUBLIC_DOMAIN + "\n", encoding="ascii", newline="\n")


if __name__ == "__main__":
    build()

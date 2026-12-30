#!/usr/bin/env python3
"""Build the static blog from blog/_src/*.md.

Run from the repo root:  python3 blog/_src/build.py
Writes blog/index.html, blog/<slug>/index.html and refreshes sitemap.xml.

Markdown conventions (kept deliberately small):
  - frontmatter: title, description, slug, keyword, image, date (YYYY-MM-DD)
  - one "# H1", then "## " / "### " headings, paragraphs, "- " and "1. " lists,
    **bold** and [links](url)
  - a "## سؤالات متداول" section with "### question" + answer paragraphs
    becomes a collapsible FAQ (with FAQPage schema)
  - the last "## " section becomes the dark call-to-action block; a line made
    only of links becomes its buttons
"""
import datetime
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "blog" / "_src"
OUT = ROOT / "blog"
SITE = "https://mywebbot.ir"
TG = "https://t.me/mywebsiteirbot"
BALE = "https://ble.ir/mywebbot"
FAQ_TITLE = "سؤالات متداول"
FEATURES_DATE = "2026-12-02"  # bump when /features/ changes
ASSISTANT_DATE = "2026-12-30"  # bump when /wordpress-assistant/ changes

FA_DIGITS = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")
JALALI_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
                 "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"]


def fa(n):
    return str(n).translate(FA_DIGITS)


def to_jalali(gy, gm, gd):
    g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
    gy2 = gy + 1 if gm > 2 else gy
    days = (355666 + 365 * gy + (gy2 + 3) // 4 - (gy2 + 99) // 100
            + (gy2 + 399) // 400 + gd + g_d_m[gm - 1])
    jy = -1595 + 33 * (days // 12053)
    days %= 12053
    jy += 4 * (days // 1461)
    days %= 1461
    if days > 365:
        jy += (days - 1) // 365
        days = (days - 1) % 365
    if days < 186:
        jm, jd = 1 + days // 31, 1 + days % 31
    else:
        jm, jd = 7 + (days - 186) // 30, 1 + (days - 186) % 30
    return jy, jm, jd


def fa_date(iso):
    y, m, d = map(int, iso.split("-"))
    jy, jm, jd = to_jalali(y, m, d)
    return f"{fa(jd)} {JALALI_MONTHS[jm - 1]} {fa(jy)}"


def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)

    def link(m):
        url = m.group(2)
        ext = url.startswith("http") and not url.startswith(SITE)
        attrs = ' target="_blank" rel="noopener"' if ext else ""
        return f'<a href="{html.escape(url)}"{attrs}>{m.group(1)}</a>'
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)


def parse(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", raw, re.S)
    meta = {}
    for line in m.group(1).splitlines():
        k, v = line.split(":", 1)
        meta[k.strip()] = v.strip().strip('"')
    body = m.group(2)
    words = len(re.findall(r"\S+", body))
    meta["minutes"] = max(1, round(words / 200))

    # split into blocks by "## " headings
    sections, cur = [], {"title": None, "lines": []}
    for line in body.splitlines():
        if line.startswith("# "):
            meta.setdefault("h1", line[2:].strip())
            continue
        if line.startswith("## "):
            sections.append(cur)
            cur = {"title": line[3:].strip(), "lines": []}
        else:
            cur["lines"].append(line)
    sections.append(cur)
    meta["sections"] = sections
    return meta


def blocks(lines):
    """Group lines into paragraphs, lists and h3s."""
    out, para, lst = [], [], None

    def flush():
        nonlocal para, lst
        if para:
            out.append(("p", " ".join(para)))
            para = []
        if lst:
            out.append(lst)
            lst = None
    for line in lines:
        s = line.strip()
        if not s:
            flush()
            continue
        if s.startswith("### "):
            flush()
            out.append(("h3", s[4:]))
        elif re.match(r"- ", s):
            if para:
                flush()
            if not lst or lst[0] != "ul":
                flush()
                lst = ("ul", [])
            lst[1].append(s[2:])
        elif re.match(r"\d+\. ", s):
            if para:
                flush()
            if not lst or lst[0] != "ol":
                flush()
                lst = ("ol", [])
            lst[1].append(re.sub(r"^\d+\. ", "", s))
        else:
            if lst:
                flush()
            para.append(s)
    flush()
    return out


def render_blocks(bl):
    h = []
    for kind, val in bl:
        if kind == "p":
            h.append(f"<p>{inline(val)}</p>")
        elif kind == "h3":
            h.append(f"<h3>{inline(val)}</h3>")
        else:
            items = "".join(f"<li>{inline(i)}</li>" for i in val)
            h.append(f"<{kind}>{items}</{kind}>")
    return "\n".join(h)


def strip_tags(s):
    return re.sub(r"<[^>]+>", "", s)


HEAD = """<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<script>if(location.protocol==="http:"&&location.hostname!=="localhost"){{location.replace("https://"+location.host+location.pathname+location.search+location.hash)}}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#eef3ec">
<meta property="og:type" content="{ogtype}">
<meta property="og:locale" content="fa_IR">
<meta property="og:site_name" content="مای‌وب‌بات">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
{ogimg}<meta name="twitter:card" content="{twcard}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/kamand-900.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/blog/assets/blog.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>

<header><div class="w"><div class="bar">
  <a class="logo" href="/"><span class="dot"></span>مای‌وب‌بات</a>
  <nav aria-label="منوی اصلی"><a href="/features/">ویژگی‌ها</a><a href="/#demo">دمو</a><a class="on" href="/blog/">مقالات</a><a href="/#bots">بات‌ها</a><a href="/#price">قیمت</a><a href="/#faq">سؤالات</a></nav>
  <a class="btn" href="{tg}" data-start>۷ روز رایگان</a>
</div></div></header>
"""

FOOT = """
<div class="w"><footer><span>© مای‌وب‌بات</span><span><a href="/wordpress-assistant/">دستیار هوشمند وردپرس</a><span class="sep">•</span><a href="https://t.me/mywebbotchannel">کانال تلگرام مای‌وب‌بات</a><span class="sep">•</span><a href="https://cafebazaar.ir/app/ir.mywebbot.foroushyar">دانلود اپ از بازار</a><span class="sep">•</span><a href="https://myket.ir/app/ir.mywebbot.foroushyar">دانلود اپ از مایکت</a></span><span class="enamad"><a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=9183177&code=ZhVq6vz5qkFrFWMpbl001oIzLCIi3flY'><img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=9183177&Code=ZhVq6vz5qkFrFWMpbl001oIzLCIi3flY' alt='نماد اعتماد الکترونیکی' style='cursor:pointer' onerror="this.onerror=null;this.src='https://reg2.enamad.ir/rc/outResource/dist/img/logopng/110.png'" code='ZhVq6vz5qkFrFWMpbl001oIzLCIi3flY'></a></span></footer></div>
<script src="/assets/start.js" defer></script>
</body>
</html>
"""


def card(p, heading="h2"):
    return f"""<a class="post" href="/blog/{p['slug']}/">
  <picture><source srcset="/blog/images/{p['slug']}.webp" type="image/webp"><img src="/blog/images/{p['slug']}.jpg" width="1200" height="630" alt="{html.escape(p['h1'])}" loading="lazy"></picture>
  <div class="in"><{heading}>{html.escape(p['h1'])}</{heading}><p>{html.escape(p['description'])}</p>
  <div class="meta"><span>{fa_date(p['date'])}</span><span>{fa(p['minutes'])} دقیقه مطالعه</span></div>
  <span class="more">خوندن مقاله ←</span></div>
</a>"""


def build_post(p, posts):
    url = f"{SITE}/blog/{p['slug']}/"
    secs = p["sections"]
    intro, rest = secs[0], secs[1:]
    cta = rest[-1]
    body_secs = rest[:-1]
    faq = [s for s in body_secs if s["title"] == FAQ_TITLE]
    body_secs = [s for s in body_secs if s["title"] != FAQ_TITLE]

    parts = [render_blocks(blocks(intro["lines"]))]
    for s in body_secs:
        parts.append(f"<h2>{inline(s['title'])}</h2>")
        parts.append(render_blocks(blocks(s["lines"])))
    prose = "\n".join(parts)

    faq_html, faq_items = "", []
    if faq:
        q, ans = None, []
        for kind, val in blocks(faq[0]["lines"]) + [("h3", None)]:
            if kind == "h3":
                if q:
                    faq_items.append((q, ans))
                q, ans = val, []
            else:
                ans.append(val)
        dets = "\n".join(
            f'<details class="glass"><summary>{inline(q)}</summary>'
            + "".join(f"<p>{inline(a)}</p>" for a in ans) + "</details>"
            for q, ans in faq_items)
        faq_html = f'<section class="faqw"><h2>{FAQ_TITLE}</h2>\n{dets}\n</section>'

    cta_paras, cta_links = [], []
    for kind, val in blocks(cta["lines"]):
        links = re.findall(r"\[([^\]]+)\]\(([^)]+)\)", val)
        if links and not re.sub(r"\[[^\]]+\]\([^)]+\)|[\s·]", "", val):
            cta_links = links
        else:
            cta_paras.append(val)
    # the link line in the Markdown is kept as a no-JS fallback target; on the page
    # a single button opens the Telegram/Bale picker (/assets/start.js)
    fallback = cta_links[0][1] if cta_links else TG
    btns = f'<a class="btn" href="{html.escape(fallback)}" data-start>شروع ۷ روز رایگان ←</a>'
    cta_html = (f'<div class="end"><h2>{inline(cta["title"])}</h2>'
                + "".join(f"<p>{inline(x)}</p>" for x in cta_paras)
                + f'<div class="ctas">{btns}</div></div>')

    others = [o for o in posts if o["slug"] != p["slug"]][:2]
    rel = ('<section class="rel"><h2>بیشتر بخون</h2><div class="posts">'
           + "".join(card(o, "h3") for o in others) + "</div></section>") if others else ""

    img = f"{SITE}{p['image']}"
    ld = [
        {"@context": "https://schema.org", "@type": "BlogPosting",
         "headline": p["h1"], "description": p["description"], "image": img,
         "datePublished": p["date"], "dateModified": p["date"], "inLanguage": "fa-IR",
         "mainEntityOfPage": url, "keywords": p.get("keyword", ""),
         "author": {"@type": "Organization", "name": "مای‌وب‌بات", "url": SITE + "/"},
         "publisher": {"@type": "Organization", "@id": SITE + "/#org", "name": "مای‌وب‌بات", "url": SITE + "/",
                       "logo": {"@type": "ImageObject", "url": SITE + "/assets/logo-512.png"}}},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "مای‌وب‌بات", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "وبلاگ", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["h1"], "item": url}]},
    ]
    if faq_items:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": strip_tags(inline(q)),
             "acceptedAnswer": {"@type": "Answer", "text": " ".join(strip_tags(inline(a)) for a in ans)}}
            for q, ans in faq_items]})

    head = HEAD.format(
        title=html.escape(p["title"]) + " | وبلاگ مای‌وب‌بات", desc=html.escape(p["description"]),
        url=url, ogtype="article", twcard="summary_large_image", tg=TG,
        ogimg=(f'<meta property="og:image" content="{img}">\n<meta property="og:image:width" content="1200">\n'
               f'<meta property="og:image:height" content="630">\n'
               f'<meta property="article:published_time" content="{p["date"]}">\n'),
        ld=json.dumps(ld, ensure_ascii=False))

    page = head + f"""
<main class="w">
  <div class="crumb"><a href="/">مای‌وب‌بات</a> / <a href="/blog/">مقالات</a></div>
  <div class="ahead">
    <span class="lab">فروشیار</span>
    <h1>{html.escape(p['h1'])}</h1>
    <div class="meta"><span>{fa_date(p['date'])}</span><span>{fa(p['minutes'])} دقیقه مطالعه</span></div>
  </div>
  <div class="cover"><picture><source srcset="/blog/images/{p['slug']}.webp" type="image/webp"><img src="/blog/images/{p['slug']}.jpg" width="1200" height="630" alt="{html.escape(p['h1'])}"></picture></div>
  <article class="glass prose">
{prose}
  </article>
  {faq_html}
  {cta_html}
  {rel}
</main>
""" + FOOT
    d = OUT / p["slug"]
    d.mkdir(exist_ok=True)
    (d / "index.html").write_text(page, encoding="utf-8")


def build_index(posts):
    url = f"{SITE}/blog/"
    title = "وبلاگ مای‌وب‌بات؛ آموزش مدیریت فروشگاه ووکامرس"
    desc = "آموزش‌ها و نکته‌های کاربردی برای مدیریت فروشگاه ووکامرس از تلگرام و بله: تغییر گروهی قیمت، مدیریت با موبایل و ربات‌های فروشگاهی."
    ld = {"@context": "https://schema.org", "@type": "Blog", "name": "وبلاگ مای‌وب‌بات", "url": url,
          "inLanguage": "fa-IR", "blogPost": [
              {"@type": "BlogPosting", "headline": p["h1"], "url": f"{SITE}/blog/{p['slug']}/",
               "datePublished": p["date"], "image": SITE + p["image"]} for p in posts]}
    head = HEAD.format(title=title, desc=desc, url=url, ogtype="website", twcard="summary_large_image", tg=TG,
                       ogimg=f'<meta property="og:image" content="{SITE}{posts[0]["image"]}">\n' if posts else "",
                       ld=json.dumps(ld, ensure_ascii=False))
    page = head + f"""
<main class="w">
  <div class="bhero">
    <span class="lab">مقالات</span>
    <h1>فروشگاهت رو <span>ساده‌تر</span> اداره کن.</h1>
    <p>نکته‌ها و آموزش‌های کوتاه برای مدیریت فروشگاه ووکامرسی، از تغییر قیمت تا کار با گوشی و ربات‌های تلگرام و بله.</p>
  </div>
  <div class="posts">
{chr(10).join(card(p) for p in posts)}
  </div>
</main>
""" + FOOT
    (OUT / "index.html").write_text(page, encoding="utf-8")


def build_sitemap(posts):
    today = datetime.date.today().isoformat()
    urls = [(SITE + "/", today), (SITE + "/blog/", max([p["date"] for p in posts] or [today]))]
    urls += [(f"{SITE}/blog/{p['slug']}/", p["date"]) for p in posts]
    urls[1:1] = [(SITE + "/wordpress-assistant/", ASSISTANT_DATE), (SITE + "/features/", FEATURES_DATE)]
    sm = ROOT / "sitemap.xml"
    old = sm.read_text(encoding="utf-8") if sm.exists() else ""
    home = re.search(r"<loc>https://mywebbot.ir/</loc><lastmod>([\d-]+)</lastmod>", old)
    if home:
        urls[0] = (SITE + "/", home.group(1))
    body = "\n".join(f"  <url><loc>{u}</loc><lastmod>{d}</lastmod></url>" for u, d in urls)
    sm.write_text('<?xml version="1.0" encoding="UTF-8"?>\n'
                  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                  f"{body}\n</urlset>\n", encoding="utf-8")


def main():
    posts = [parse(f) for f in SRC.glob("*.md")]
    posts.sort(key=lambda p: (p["date"], p["slug"]), reverse=True)
    for p in posts:
        build_post(p, posts)
    build_index(posts)
    build_sitemap(posts)
    print("built", len(posts), "posts")


if __name__ == "__main__":
    main()

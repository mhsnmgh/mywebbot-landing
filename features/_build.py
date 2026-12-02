#!/usr/bin/env python3
"""Build /features/index.html from the feature list below.

Run from the repo root:  python3 features/_build.py
Reuses the blog's header/footer template and stylesheet. Videos are the
web-sized copies of the Telegram channel episodes in /assets/video/
(540x960, re-encode from channel/episodes/*/video.mp4 when an episode changes).
"""
import html
import importlib.util
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("blog", ROOT / "blog" / "_src" / "build.py")
blog = importlib.util.module_from_spec(spec)
spec.loader.exec_module(blog)
SITE, TG = blog.SITE, blog.TG
DATE = blog.FEATURES_DATE

# (video slug, emoji, title, hook, bullet points, colour)
FEATURES = [
    ("01-add-product", "📦", "افزودن محصول با یه پیام",
     "برای یه محصول ساده دیگه لازم نیست پشت لپ‌تاپ بشینی و توی ده‌تا تب و فیلد پیشخوان وردپرس گم بشی.",
     ["عکس محصول رو برای بات بفرست", "اسم و قیمتش رو بنویس", "چند ثانیه بعد محصول با عکس و قیمت روی سایته؛ ویرایشش هم همین‌قدر ساده‌ست"], "green"),
    ("02-bulk-price", "💸", "تغییر گروهی قیمت",
     "بازار عوض شد و باید قیمت ده‌ها محصول رو به‌روز کنی؟ یکی‌یکی توی پیشخوان یعنی یه روز کامل کار.",
     ["فایل اکسل قیمت‌ها رو برای بات بفرست", "یا فقط با یه پیام بگو چی عوض بشه؛ مثلاً «قیمت همه‌ی ماگ‌ها بشه ۲۸۰ هزار»", "قیمت همه‌ی محصولات یک‌جا روی سایت به‌روز می‌شه"], "amber"),
    ("03-excel-import", "📊", "ورود گروهی محصولات با اکسل",
     "ده‌ها محصول جدید داری؟ وارد کردن تک‌تکشون یعنی چند ساعت کپی و پیست.",
     ["لیست محصولات رو توی یه فایل اکسل بنویس (اسم، قیمت و…)", "فایل رو برای بات بفرست", "همه‌ی محصولات یک‌جا روی سایتت ساخته می‌شن"], "blue"),
    ("04-ai-description", "✍️", "توضیح محصول با هوش مصنوعی",
     "توضیح محصول همیشه می‌مونه برای «بعداً»؟ ولی مشتری قبل از خرید همین متن رو می‌خونه.",
     ["بگو برای کدوم محصول بنویسه", "یه توضیح کوتاه جذاب و یه توضیح بلند و کامل می‌نویسه", "مستقیم روی صفحه‌ی محصول قرار می‌گیره"], "pink"),
    ("05-ai-seo", "🔍", "سئوی محصول با هوش مصنوعی",
     "می‌خوای وقتی مشتری اسم محصولت رو جستجو می‌کنه، فروشگاه تو رو ببینه؟ اولین قدمش سئوی درست هر محصوله.",
     ["کلمه کلیدی مناسب برای هر محصول", "متای سئو؛ همون متنی که زیر لینک توی نتایج گوگل دیده می‌شه", "بدون افزونه‌ی پیچیده و بدون دانش فنی"], "green"),
    ("06-discount-code", "🎟", "ساخت کد تخفیف",
     "یلدا، بلک‌فرایدی، تولد فروشگاه… دیگه لازم نیست توی پیشخوان ووکامرس دنبال بخش کوپن‌ها بگردی.",
     ["به فروشیار بگو چند درصد تخفیف می‌خوای", "کد تخفیف همون لحظه روی سایتت ساخته می‌شه", "کد رو برای مشتری‌هات بفرست"], "amber"),
    ("07-webp-images", "🖼", "تبدیل عکس‌ها به WebP",
     "عکس‌های چند مگابایتی صفحه‌های فروشگاهت رو کند می‌کنن؛ مشتری منتظر نمی‌مونه و گوگل هم سایت کند رو دوست نداره.",
     ["عکس‌های محصول به فرمت سبک WebP تبدیل می‌شن", "کیفیت تقریباً همونه، حجم چند برابر کمتر", "سایت سریع‌تر باز می‌شه و سئو هم بهتر می‌شه"], "blue"),
    ("08-telegram-and-bale", "💬", "هم تلگرام، هم بله",
     "تلگرام قطعه یا فیلترشکن نداری؟ فروشگاهت نباید منتظر بمونه.",
     ["فروشیار توی پیام‌رسان بله هم هست، با همون امکانات", "همون اشتراک و همون توکن‌ها", "می‌تونی هم‌زمان از هر دو استفاده کنی"], "pink"),
]

STYLE = """<style>
.fhero{padding:64px 0 10px;text-align:center}
.fhero h1{font-size:clamp(32px,4.4vw,52px);line-height:1.35;font-weight:900;letter-spacing:-.5px;margin-bottom:12px}
.fhero h1 span{color:var(--green)}
.fhero p{color:var(--mut);font-size:18px;max-width:600px;margin:auto}
.toc{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:28px auto 0;max-width:820px}
.toc a{background:#fff;border-radius:99px;padding:6px 14px;font-size:14px;font-weight:700;box-shadow:0 3px 10px rgba(0,0,0,.04);transition:.2s}
.toc a:hover{background:#bff0c6}
.feat{display:grid;grid-template-columns:1fr 300px;gap:56px;align-items:center;max-width:980px;margin:70px auto 0;scroll-margin-top:100px}
.feat:nth-of-type(even){grid-template-columns:300px 1fr}
.feat:nth-of-type(even) .ftxt{order:2}
.fnum{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--green);background:#fff;border-radius:99px;padding:4px 14px;box-shadow:0 3px 10px rgba(0,0,0,.04);margin-bottom:12px}
.feat h2{font-size:clamp(24px,3vw,34px);font-weight:900;line-height:1.4;margin-bottom:10px}
.feat .hook{color:var(--mut);margin-bottom:18px}
.feat ul{list-style:none;display:grid;gap:8px}
.feat li{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.7);border:1px solid #fff;border-radius:16px;padding:10px 14px}
.feat li b{flex:0 0 26px;height:26px;border-radius:9px;display:grid;place-items:center;font-size:13px;color:#fff;background:var(--dark);margin-top:2px}
.c-green li b{background:#2f9e57}.c-amber li b{background:#eea01c}.c-blue li b{background:#4b6df0}.c-pink li b{background:#e8577e}
.phone{position:relative;width:100%;aspect-ratio:9/16;border-radius:38px;background:#163222;padding:8px;box-shadow:0 34px 70px rgba(20,50,30,.2),inset 0 0 0 2px #2c4a38}
.phone video{display:block;width:100%;height:100%;border-radius:31px;object-fit:cover;background:#eef3ec}
.playb{position:absolute;inset:0;margin:auto;width:70px;height:70px;border-radius:50%;border:0;background:rgba(22,50,34,.85);color:#bff0c6;display:grid;place-items:center;cursor:pointer;box-shadow:0 0 0 9px rgba(191,240,198,.35);transition:.2s;padding-left:4px}
.playb:hover{transform:scale(1.06)}
.vplay.on .playb{display:none}
.fdemo{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;max-width:980px;margin:100px auto 0}
.fdemo h2{font-size:clamp(26px,3.2vw,38px);font-weight:900;line-height:1.4;margin-bottom:10px}
.fdemo p{color:var(--mut);margin-bottom:22px}
@media(max-width:760px){
 .fhero{padding:36px 0 0}.fhero p{font-size:16px}
 .feat,.feat:nth-of-type(even){grid-template-columns:1fr;gap:26px;margin-top:56px;text-align:center}
 .feat:nth-of-type(even) .ftxt{order:0}
 .feat .phone{max-width:270px;margin:auto}
 .feat li{text-align:right}
 .fdemo{grid-template-columns:1fr;text-align:center;margin-top:70px}
}
</style>
"""


def feature(i, f):
    slug, emo, title, hook, points, col = f
    lis = "".join(f"<li><b>{blog.fa(n + 1)}</b><span>{html.escape(p)}</span></li>" for n, p in enumerate(points))
    return f"""
  <article class="feat c-{col}" id="{slug[3:]}">
    <div class="ftxt">
      <span class="fnum">{emo} ویژگی {blog.fa(i + 1)}</span>
      <h2>{html.escape(title)}</h2>
      <p class="hook">{html.escape(hook)}</p>
      <ul>{lis}</ul>
    </div>
    <div class="phone vplay"><video src="/assets/video/{slug}.mp4" poster="/assets/video/{slug}.webp" preload="none" playsinline controls width="540" height="960" aria-label="ویدیوی {html.escape(title)}"></video><button type="button" class="playb" aria-label="پخش ویدیوی {html.escape(title)}"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></div>
  </article>"""


def main():
    url = SITE + "/features/"
    title = "ویژگی‌های فروشیار؛ مدیریت فروشگاه ووکامرس از تلگرام و بله | مای‌وب‌بات"
    desc = ("همه‌ی امکانات فروشیار با ویدیو: افزودن محصول با یه پیام، تغییر گروهی قیمت، ورود محصولات با اکسل، "
            "توضیح و سئوی محصول با هوش مصنوعی، کد تخفیف و تبدیل عکس به WebP؛ در تلگرام و بله.")
    ld = [
        {"@context": "https://schema.org", "@type": "WebPage", "name": title, "url": url, "description": desc,
         "isPartOf": {"@id": SITE + "/#org"}},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "مای‌وب‌بات", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "ویژگی‌ها", "item": url}]},
    ] + [
        {"@context": "https://schema.org", "@type": "VideoObject", "name": "فروشیار: " + f[2], "description": f[3],
         "thumbnailUrl": f"{SITE}/assets/video/{f[0]}.webp", "contentUrl": f"{SITE}/assets/video/{f[0]}.mp4",
         "uploadDate": DATE + "T19:00:00+03:30", "inLanguage": "fa"} for f in FEATURES
    ]
    head = blog.HEAD.format(title=html.escape(title), desc=html.escape(desc), url=url, ogtype="website",
                            twcard="summary_large_image", tg=TG,
                            ogimg=f'<meta property="og:image" content="{SITE}/assets/og-home.jpg">\n',
                            ld=json.dumps(ld, ensure_ascii=False))
    head = head.replace('<a class="on" href="/blog/">', '<a href="/blog/">').replace(
        '<a href="/features/">ویژگی‌ها</a>', '<a class="on" href="/features/">ویژگی‌ها</a>')
    head = head.replace("</head>", STYLE + "</head>")
    toc = "".join(f'<a href="#{f[0][3:]}">{f[1]} {html.escape(f[2])}</a>' for f in FEATURES)
    page = head + f"""
<main class="w">
  <div class="fhero">
    <span class="lab">ویژگی‌ها</span>
    <h1>هر کاری فروشگاهت لازم داره، <span>با یه پیام</span>.</h1>
    <p>فروشیار به فروشگاه ووکامرسی‌ات وصل می‌شه و کارهای روزمره رو از داخل تلگرام و بله انجام می‌ده. هر ویژگی رو توی یه ویدیوی کوتاه ببین.</p>
    <nav class="toc" aria-label="فهرست ویژگی‌ها">{toc}</nav>
  </div>
{"".join(feature(i, f) for i, f in enumerate(FEATURES))}

  <div class="fdemo" id="demo">
    <div>
      <span class="lab">دموی تعاملی</span>
      <h2>به‌جای خوندن، امتحانش کن.</h2>
      <p>یه نسخه‌ی شبیه‌سازی‌شده از فروشیار؛ روی دکمه‌ها بزن و ببین ربات چطوری کار می‌کنه.</p>
      <a class="btn" href="{TG}" data-start>نسخه‌ی واقعی: ۷ روز رایگان ←</a>
    </div>
    <div data-demo></div>
  </div>

  <div class="end">
    <h2>همه‌ی این‌ها، توی یه اشتراک.</h2>
    <p>۷ روز رایگان همه‌ی امکانات رو امتحان کن، با ۱۰۰ توکن هوش مصنوعی هدیه.</p>
    <div class="ctas"><a class="btn" href="{TG}" data-start>شروع ۷ روز رایگان ←</a><a class="btn light" href="/#price">قیمت</a></div>
  </div>
</main>
<script>
document.querySelectorAll(".vplay").forEach(function(w){{var v=w.querySelector("video"),b=w.querySelector(".playb");
 v.controls=false;b.addEventListener("click",function(){{w.classList.add("on");v.controls=true;v.play()}});
 v.addEventListener("play",function(){{w.classList.add("on");v.controls=true;document.querySelectorAll(".vplay video").forEach(function(o){{if(o!==v)o.pause()}})}})}});
</script>
<script src="/assets/demo.js" defer></script>
""" + blog.FOOT
    (ROOT / "features" / "index.html").write_text(page, encoding="utf-8")
    print("built features/index.html")


if __name__ == "__main__":
    main()

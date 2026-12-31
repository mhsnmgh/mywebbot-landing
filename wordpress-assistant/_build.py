#!/usr/bin/env python3
"""Build /wordpress-assistant/ (landing page for «دستیار هوشمند وردپرس»).

Run from the repo root:  python3 wordpress-assistant/_build.py
Reuses the blog's header/footer template and stylesheet. Bump ASSISTANT_DATE in
blog/_src/build.py when the content changes, then run that build for the sitemap.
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
BAZAAR = "https://cafebazaar.ir/app/ir.mywebbot.foroushyar"
MYKET = "https://myket.ir/app/ir.mywebbot.foroushyar"

# (emoji, title, text, /features/ anchor)
TASKS = [
    ("📦", "محصول جدید با یه پیام", "عکس رو بفرست و اسم و قیمت رو بنویس؛ محصول روی سایت ساخته می‌شه.", "add-product"),
    ("💸", "تغییر گروهی قیمت", "با فایل اکسل یا یه پیام، قیمت چند محصول رو یک‌جا عوض کن.", "bulk-price"),
    ("📊", "ورود محصولات با اکسل", "لیست محصولات رو توی یه فایل بفرست تا همه با هم وارد سایت بشن.", "excel-import"),
    ("✍️", "توضیح محصول با هوش مصنوعی", "توضیح کوتاه و بلند فارسی می‌نویسه و روی صفحه‌ی محصول می‌ذاره.", "ai-description"),
    ("🔍", "کلمه کلیدی و متای سئو", "برای هر محصول کلمه کلیدی و متنی که زیر لینک گوگل میاد رو آماده می‌کنه.", "ai-seo"),
    ("🎟", "کد تخفیف", "بگو چند درصد؛ کد همون لحظه روی فروشگاهت ساخته می‌شه.", "discount-code"),
]

KINDS = [
    ("افزونه‌ی تولید محتوا", "داخل پیشخوان نصب می‌شه و متن و تصویر نوشته‌ها رو می‌سازه.", "وبلاگ و سایت محتوایی"),
    ("چت‌بات سایت", "گوشه‌ی سایت به سؤال بازدیدکننده‌ها جواب می‌ده.", "پشتیبانی مشتری"),
    ("دستیار مدیریت فروشگاه", "به‌جای خودت محصول، قیمت و کد تخفیف رو روی سایت ثبت می‌کنه.", "صاحب فروشگاه ووکامرسی؛ فروشیار از این دسته‌ست"),
]

FAQ = [
    ("دستیار هوشمند وردپرس چیه؟",
     "ابزاریه که بخشی از کارهای سایت وردپرسی رو با هوش مصنوعی یا با یه دستور ساده انجام می‌ده. بعضی‌ها محتوا می‌نویسن، بعضی‌ها جواب بازدیدکننده رو می‌دن و بعضی‌ها مثل فروشیار کارهای مدیریت فروشگاه رو انجام می‌دن."),
    ("فروشیار روی هر سایت وردپرسی کار می‌کنه؟",
     "نه، سایتت باید ووکامرس داشته باشه. اگه سایتت فقط وبلاگ یا شرکتیه، فروشیار به کارت نمیاد."),
    ("به سؤال مشتری‌های سایتم هم جواب می‌ده؟",
     "نه. فروشیار با خودت کار می‌کنه، نه با بازدیدکننده‌ی سایت. اگه دنبال پاسخ خودکار به مشتری هستی، باید یه افزونه‌ی چت‌بات نصب کنی."),
    ("اپش رو با چه اسمی پیدا کنم؟",
     "توی بازار و مایکت «دستیار هوشمند وردپرس» رو جستجو کن؛ سازنده‌اش مای‌وب‌باته. روی آیفون نسخه‌ی وبش رو از app.mywebbot.ir باز کن و به صفحه‌ی اصلی گوشیت اضافه کن."),
    ("وصل کردن سایت به فروشیار امنه؟",
     "بات با کلید API که خودت توی ووکامرس می‌سازی وصل می‌شه و رمز پیشخوان رو لازم نداره. هر وقت بخوای می‌تونی کلید رو باطل کنی."),
    ("هزینه‌اش چقدره؟",
     "۷ روز اول رایگانه و ۱۰۰ توکن هوش مصنوعی هدیه داره. قیمت به‌روز اشتراک ماهانه توی بخش قیمت صفحه‌ی اصلی نوشته شده."),
]

STYLE = """<style>
.ahero{display:grid;grid-template-columns:1.1fr 1fr;gap:50px;align-items:center;padding:60px 0 10px}
.ahero h1{font-size:clamp(32px,4.4vw,52px);line-height:1.35;font-weight:900;letter-spacing:-.5px;margin-bottom:14px}
.ahero h1 span{color:var(--green)}
.ahero p{color:var(--mut);font-size:18px;max-width:520px;margin-bottom:26px}
.acts{display:flex;flex-wrap:wrap;gap:10px}
.sec{max-width:980px;margin:90px auto 0}
.sec h2{font-size:clamp(25px,3.1vw,36px);font-weight:900;line-height:1.45;margin-bottom:10px}
.sec .sub{color:var(--mut);max-width:640px;margin-bottom:26px}
.tasks{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.task{padding:24px;transition:.2s;display:block}.task:hover{transform:translateY(-3px)}
.task i{font-style:normal;font-size:26px}
.task h3{font-size:18px;font-weight:900;line-height:1.6;margin:8px 0 4px}
.task p{color:var(--mut);font-size:15px}
.tasks+p{margin-top:20px}
.lnk{color:#237a43;font-weight:700;border-bottom:1.5px solid rgba(47,158,87,.3)}
.kinds{width:100%;border-collapse:collapse}
.kinds th,.kinds td{text-align:start;padding:14px 12px;vertical-align:top;border-bottom:1px solid rgba(20,35,26,.08)}
.kinds thead th{color:var(--mut);font-size:14px}
.kinds tr:last-child>*{border-bottom:0}
.kinds tbody tr:last-child{color:#237a43;font-weight:700}
.ways{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ways h3{font-size:19px;font-weight:900;margin-bottom:6px}
.ways p{color:var(--mut);font-size:15.5px;margin-bottom:14px}
.ways a{margin-inline-end:14px}
.steps3{counter-reset:s;list-style:none;display:grid;gap:10px;max-width:680px}
.steps3 li{counter-increment:s;display:flex;gap:14px;align-items:flex-start;padding:16px 20px;border-radius:20px}
.steps3 li::before{content:counter(s,persian);flex:0 0 30px;height:30px;border-radius:10px;background:var(--dark);color:#fff;font-weight:700;display:grid;place-items:center}
.sec.faqw{max-width:780px}
.reads{display:grid;gap:10px;justify-items:start}
@media(max-width:860px){
 .ahero{grid-template-columns:1fr;gap:34px;padding-top:34px}
 .tasks,.ways{grid-template-columns:1fr}
 .sec{margin-top:64px}
 .kinds thead{display:none}.kinds tr,.kinds th,.kinds td{display:block}
 .kinds th,.kinds td{border:0;padding:2px 0}.kinds tbody tr{padding:14px 0;border-bottom:1px solid rgba(20,35,26,.08)}
 .kinds tbody tr:last-child{border:0}
}
</style>
"""


def main():
    e = html.escape
    url = SITE + "/wordpress-assistant/"
    title = "دستیار هوشمند وردپرس برای فروشگاه ووکامرس | فروشیار"
    desc = ("فروشیار دستیار هوشمند وردپرس برای فروشگاه ووکامرسیه: افزودن محصول، تغییر گروهی قیمت، توضیح و سئو با "
            "هوش مصنوعی از اپ اندروید، تلگرام و بله. ۷ روز رایگان.")
    ld = [
        {"@context": "https://schema.org", "@type": "WebPage", "@id": url + "#page", "name": title, "url": url,
         "description": desc, "inLanguage": "fa-IR", "isPartOf": {"@id": SITE + "/#website"},
         "about": {"@id": SITE + "/#app"}, "dateModified": blog.ASSISTANT_DATE},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "مای‌وب‌بات", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "دستیار هوشمند وردپرس", "item": url}]},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
    ]
    head = blog.HEAD.format(title=e(title), desc=e(desc), url=url, ogtype="website", twcard="summary_large_image",
                            tg=TG, ogimg=f'<meta property="og:image" content="{SITE}/assets/og-home.jpg">\n',
                            ld=json.dumps(ld, ensure_ascii=False))
    head = head.replace('<a class="on" href="/blog/">', '<a href="/blog/">').replace("</head>", STYLE + "</head>")
    tasks = "\n".join(f'<a class="glass task" href="/features/#{a}"><i>{i}</i><h3>{e(t)}</h3><p>{e(d)}</p></a>'
                      for i, t, d, a in TASKS)
    kinds = "\n".join(f'<tr><th scope="row">{e(k)}</th><td>{e(d)}</td><td>{e(w)}</td></tr>' for k, d, w in KINDS)
    faq = "\n".join(f'<details class="glass"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in FAQ)
    page = head + f"""
<main class="w">
  <div class="ahero">
    <div>
      <span class="lab">فروشیار</span>
      <h1>دستیار هوشمند وردپرس، <span>برای صاحب فروشگاه</span></h1>
      <p>فروشیار به سایت وردپرسی و ووکامرسی‌ات وصل می‌شه و کارهای روزمره‌اش رو از روی گوشی انجام می‌ده: محصول اضافه می‌کنه، قیمت‌ها رو عوض می‌کنه و با هوش مصنوعی توضیح می‌نویسه.</p>
      <div class="acts"><a class="btn" href="{TG}" data-start>شروع ۷ روز رایگان ←</a><a class="btn light" href="{BAZAAR}" target="_blank" rel="noopener"><img src="/assets/app/bazaar.svg" width="22" height="22" alt="">بازار</a><a class="btn light" href="{MYKET}" target="_blank" rel="noopener"><img src="/assets/app/myket.svg" width="22" height="22" alt="">مایکت</a></div>
    </div>
    <div data-demo></div>
  </div>

  <section class="sec">
    <h2>چه کارهایی رو بهش می‌سپری؟</h2>
    <p class="sub">روی هر کدوم بزن تا ویدیوی کوتاهش رو ببینی.</p>
    <div class="tasks">
{tasks}
    </div>
    <p>توی اپ اندروید، سفارش‌ها، موجودی و گزارش فروش رو هم می‌بینی و مدیریت می‌کنی.</p>
  </section>

  <section class="sec">
    <h2>کدوم دستیار وردپرس به کارت میاد؟</h2>
    <p class="sub">به چند جور ابزار مختلف می‌گن دستیار هوش مصنوعی وردپرس. قبل از نصب ببین کدومش رو لازم داری.</p>
    <div class="glass"><table class="kinds">
      <thead><tr><th scope="col">نوع دستیار</th><th scope="col">چی کار می‌کنه</th><th scope="col">مناسب برای</th></tr></thead>
      <tbody>
{kinds}
      </tbody>
    </table></div>
  </section>

  <section class="sec">
    <h2>از هر جا که راحت‌تری</h2>
    <p class="sub">لازم نیست پیشخوان وردپرس رو باز کنی.</p>
    <div class="ways">
      <div class="glass"><h3>اپ اندروید</h3><p>توی بازار و مایکت با اسم «دستیار هوشمند وردپرس».</p><a class="lnk" href="{BAZAAR}" target="_blank" rel="noopener">بازار</a><a class="lnk" href="{MYKET}" target="_blank" rel="noopener">مایکت</a></div>
      <div class="glass"><h3>تلگرام</h3><p>روی گوشی و کامپیوتر، بدون نصب برنامه‌ی جدا.</p><a class="lnk" href="{TG}" target="_blank" rel="noopener">ربات تلگرام</a></div>
      <div class="glass"><h3>بله</h3><p>همون امکانات ربات تلگرام، بدون فیلترشکن.</p><a class="lnk" href="{blog.BALE}" target="_blank" rel="noopener">ربات بله</a></div>
    </div>
  </section>

  <section class="sec">
    <h2>چطور ربات رو به سایتت وصل کنی؟</h2>
    <ol class="steps3">
      <li class="glass">ربات رو توی تلگرام یا بله باز کن و فروشیار رو انتخاب کن.</li>
      <li class="glass">آدرس سایت و کلید API ووکامرس رو بده؛ ساختنش رو قدم‌به‌قدم نشونت می‌ده.</li>
      <li class="glass">عکس اولین محصولت رو بفرست.</li>
    </ol>
  </section>

  <section class="sec faqw">
    <h2>سؤالات متداول</h2>
{faq}
  </section>

  <section class="sec">
    <h2>بیشتر بخون</h2>
    <div class="reads">
      <a class="lnk" href="/blog/woocommerce-management-app/">اپلیکیشن مدیریت ووکامرس؛ کدوم به کارت میاد؟</a>
      <a class="lnk" href="/blog/manage-woocommerce-on-mobile/">مدیریت ووکامرس با موبایل</a>
      <a class="lnk" href="/blog/woocommerce-bulk-price-update/">تغییر گروهی قیمت ووکامرس</a>
      <a class="lnk" href="/blog/bale-bot-for-online-store/">ربات بله برای فروشگاه اینترنتی</a>
    </div>
  </section>

  <div class="end">
    <h2>کار بعدی سایتت رو بسپر به فروشیار.</h2>
    <p>۷ روز رایگان، با ۱۰۰ توکن هوش مصنوعی هدیه.</p>
    <div class="ctas"><a class="btn" href="{TG}" data-start>شروع ۷ روز رایگان ←</a><a class="btn light" href="/#price">قیمت</a></div>
  </div>
</main>
<script src="/assets/demo.js" defer></script>
""" + blog.FOOT
    (ROOT / "wordpress-assistant" / "index.html").write_text(page, encoding="utf-8")
    print("built wordpress-assistant/index.html")


if __name__ == "__main__":
    main()

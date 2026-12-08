# کانال تلگرام مای‌وب‌بات (@mywebbotchannel)

انتشار خودکار، بدون هیچ سیستم روشنی: GitHub Actions (`.github/workflows/telegram-channel.yml`) هر روز ساعت ۱۹ به وقت تهران پست بعدی صف رو منتشر می‌کنه.

- `queue.json`: ترتیب پست‌ها. هر اجرا اولین پستی رو که توی `published.json` نیست منتشر می‌کنه. پست جدید = یه خط جدید آخر لیست.
- `published.json`: پست‌های منتشرشده (خود workflow آپدیتش می‌کنه).
- `publish.py`: ارسال به تلگرام (و اگه `BALE_BOT_TOKEN` و `BALE_CHANNEL` ست باشن، به کانال بله هم).
- Secrets لازم: `TELEGRAM_BOT_TOKEN`، `TELEGRAM_CHANNEL`.
- انتشار فوری: یه خط به `publish-now.txt` اضافه کن و روی main پوش کن، یا Actions → Telegram channel → Run workflow.

## ویدیوی فیچرها
هر فیچر یه قسمت توی `episodes/NN-slug/` داره: `scene.js` (انیمیشن)، `vo.wav` (صدای فارسی)، `caption.html`، و خروجی `video.mp4` + `thumb.jpg` (۱۸۰×۳۲۰، زیر ۲۰۰ کیلوبایت).
موتور مشترک (پس‌زمینه، کاراکتر فروشیار، فونت کمند، پایان‌بندی «۷ روز رایگان») توی `studio/` ـه.

ساخت یه قسمت:
```
cd channel && python3 -m http.server 8765 &      # پیش‌نمایش: http://127.0.0.1:8765/studio/index.html?ep=01-add-product
cd studio
node render.js 01-add-product /tmp/silent.mp4 30   # فریم‌ها + sfx.json
python3 mix.py 01-add-product                      # صدا + موسیقی + افکت → mix.wav
ffmpeg -i /tmp/silent.mp4 -i ../episodes/01-add-product/mix.wav -c:v copy -c:a aac -b:a 112k -ar 44100 -shortest -movflags +faststart ../episodes/01-add-product/video.mp4
```
صدا با vidIQ ساخته می‌شه (صدای «Connery - Persian Narrator»)، هر جمله یه خط؛ مدت هر خط می‌ره توی `EP.D` داخل `scene.js`. اسم برند رو برای صدا «مای وب بات» بنویس.

## پروفایل کانال
`profile/description.txt` (حداکثر ۲۵۵ کاراکتر) و `profile/avatar.jpg` (ساخته‌شده با `node profile/make-avatar.js`). هر تغییری توی `profile/` روی main، workflow «Telegram channel profile» رو اجرا می‌کنه و توضیحات و عکس کانال رو ست می‌کنه. بات باید دسترسی «Change channel info» داشته باشه.
پستی که `"pin": true` داره بعد از انتشار پین می‌شه (دسترسی «Pin messages»).

## صدای رایگان (edge-tts)
متن صدا رو توی `episodes/NN-slug/vo.txt` بنویس (هر خط یه جمله). وقتی روی main پوش بشه، workflow «Telegram channel voiceover» با edge-tts صدای `vo.wav` و مدت هر خط (`vo.json` → `D`) رو می‌سازه و کامیت می‌کنه. با `# voices: A, B` صدای دوم به‌عنوان نمونه (`vo-<name>.wav`) ساخته می‌شه.

## اینستاگرام

هر پست ویدیویی/عکسی که توی تلگرام می‌ره، بلافاصله با `instagram.py` به‌صورت Reel هم توی اینستاگرام منتشر می‌شه (API رسمی متا، «Instagram API with Instagram Login»). پست‌های متنی (بلاگ) اسکیپ می‌شن.

- Secretها: `IG_ACCESS_TOKEN`، `IG_USER_ID`، و `GH_PAT` (fine-grained، دسترسی Secrets: read/write روی همین ریپو) برای تمدید توکن. بدون دو تای اول، این مرحله بی‌صدا رد می‌شه.
- اینستاگرام خودش فایل رو از `https://mywebbot.ir/channel/<media>` دانلود می‌کنه، پس فایل باید روی main و دیپلوی‌شده باشه.
- مشخصات Reels: H.264، صدای AAC حداکثر ۱۲۸kbps (برای همین 112k)، moov اول فایل (`+faststart`).
- `Instagram` workflow: دوشنبه و پنج‌شنبه توکن ۶۰ روزه رو تمدید می‌کنه؛ با اجرای دستی و `post_id` هر پستی رو جداگانه می‌فرسته.
- کاور Reel یه فریم از ویدیوئه (`ig_cover_ms` توی queue.json، پیش‌فرض ۱۵۰۰ میلی‌ثانیه).

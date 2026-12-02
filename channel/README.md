# کانال تلگرام مای‌وب‌بات (@mywebbotchannel)

انتشار خودکار، بدون هیچ سیستم روشنی: GitHub Actions (`.github/workflows/telegram-channel.yml`) هر روز ساعت ۱۹ به وقت تهران پست بعدی صف رو منتشر می‌کنه.

- `queue.json`: ترتیب پست‌ها. هر اجرا اولین پستی رو که توی `published.json` نیست منتشر می‌کنه. پست جدید = یه خط جدید آخر لیست.
- `published.json`: پست‌های منتشرشده (خود workflow آپدیتش می‌کنه).
- `publish.py`: ارسال به تلگرام (و اگه `BALE_BOT_TOKEN` و `BALE_CHANNEL` ست باشن، به کانال بله هم).
- Secrets لازم: `TELEGRAM_BOT_TOKEN`، `TELEGRAM_CHANNEL`.
- انتشار فوری: یه خط به `publish-now.txt` اضافه کن و روی main پوش کن، یا Actions → Telegram channel → Run workflow.

## ویدیوی فیچرها
هر فیچر یه قسمت توی `episodes/NN-slug/` داره: `scene.js` (انیمیشن)، `vo.wav` (صدای فارسی)، `caption.html`، و خروجی `video.mp4` + `cover.jpg`.
موتور مشترک (پس‌زمینه، کاراکتر فروشیار، فونت کمند، پایان‌بندی «۷ روز رایگان») توی `studio/` ـه.

ساخت یه قسمت:
```
cd channel && python3 -m http.server 8765 &      # پیش‌نمایش: http://127.0.0.1:8765/studio/index.html?ep=01-add-product
cd studio
node render.js 01-add-product /tmp/silent.mp4 30   # فریم‌ها + sfx.json
python3 mix.py 01-add-product                      # صدا + موسیقی + افکت → mix.wav
ffmpeg -i /tmp/silent.mp4 -i ../episodes/01-add-product/mix.wav -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart ../episodes/01-add-product/video.mp4
```
صدا با vidIQ ساخته می‌شه (صدای «Connery - Persian Narrator»)، هر جمله یه خط؛ مدت هر خط می‌ره توی `EP.D` داخل `scene.js`. اسم برند رو برای صدا «مای وب بات» بنویس.

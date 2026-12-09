# 🍉 فال حافظ شب یلدا

سایت استاتیک فال حافظ با تم یلدا، مناسب موبایل، قابل نصب و آفلاین.

![پیش‌نمایش](docs/preview.jpg)

## امکانات
- هر ۴۹۵ غزل با تعبیر و صدای خوانش (صدا آنلاین پخش می‌شود)
- فال تصادفی بدون تکرار پشت‌سرهم، یا انتخاب غزل با شماره
- کارت استوری ۱۰۸۰×۱۹۲۰، کپی شعر، لینک مستقیم هر غزل (`?g=23`)
- شمارش معکوس تا ۳۰ آذر
- PWA: بعد از اولین بازدید بدون اینترنت باز می‌شود
- راست‌به‌چپ، قابل استفاده با صفحه‌کلید، احترام به «کاهش حرکت»
- بدون فریم‌ورک، بدون ردیاب، بدون سرور

## انتشار روی GitHub Pages
1. یک ریپوی تازه بساز (مثلاً `hafez-yalda`).
2. در **Settings → Pages → Build and deployment → Source** گزینهٔ **GitHub Actions** را انتخاب کن.
3. محتوای این پوشه (شامل پوشهٔ مخفی `.github`) را روی شاخهٔ `main` پوش کن:
   ```bash
   git init -b main
   git add .
   git commit -m "Hafez Yalda"
   git remote add origin https://github.com/USERNAME/hafez-yalda.git
   git push -u origin main
   ```
4. در تب **Actions** منتظر تیک سبز بمان. آدرس سایت: `https://USERNAME.github.io/hafez-yalda/`

گردش‌کار خودش تست‌ها را اجرا می‌کند، ۴۹۵ فایل صوتی را می‌گیرد و فشرده می‌کند، فونت وزیرمتن را اضافه می‌کند و منتشر می‌کند.
اولین اجرا چند دقیقه طول می‌کشد؛ دفعه‌های بعد صداها از کش می‌آیند.
چون همهٔ مسیرها نسبی‌اند، تنظیم `base` لازم نیست.

## اجرای محلی
```bash
python3 -m http.server 8000 -d site
```
متن و تعبیرها داخل پروژه‌اند. صدا تا وقتی `site/audio` ساخته نشده، از گیت‌هاب پخش می‌شود.
برای ساخت نسخهٔ فشرده (نیازمند git و ffmpeg): `bash scripts/fetch_audio.sh`

اگر بعد از تغییر کد نسخهٔ قدیمی دیدی، Service Worker را از DevTools حذف کن.

## تست
```bash
node --test tests/core.test.mjs
python3 -m unittest discover -s tests
```

## ساختار
| مسیر | کار |
|---|---|
| `site/index.html`, `site/styles.css` | صفحه و تم |
| `site/js/core.js` | منطق فال، تاریخ، متن اشتراک |
| `site/js/app.js` | رابط کاربری |
| `site/js/story.js` | کارت استوری |
| `site/sw.js` | کش آفلاین |
| `site/data/hafez.json` | ۴۹۵ غزل و تعبیر |
| `scripts/build_data.py` | بازسازی و اعتبارسنجی دیتا |
| `scripts/fetch_audio.sh` | دریافت و فشرده‌سازی صدا |
| `.github/workflows/deploy.yml` | تست و انتشار |

قالب دیتا:
```json
{"source": "...", "poems": [{"id": 1, "poem": ["مصرع ۱", "مصرع ۲"], "interpretation": "...", "alt": "...", "mp3": "https://..."}]}
```

## شخصی‌سازی
رنگ‌ها در ابتدای `site/styles.css` (و برای کارت استوری در `story.js`) تعریف شده‌اند.

## عیب‌یابی
- **خطا در Fetch and compress audio:** اجرا را دوباره بزن (Re-run jobs).
- **خطای دیپلوی Pages:** مطمئن شو Source روی GitHub Actions است.
- **صدا پخش نمی‌شود:** اتصال اینترنت و اجرای موفق مرحلهٔ صدا را بررسی کن.

## منابع و حقوق
- دیتا: [hafez](https://github.com/kavehbc/hafez) که متن را از [HafezFaalDatabase](https://github.com/mahmoud-eskandari/HafezFaalDatabase) گرفته است.
- صدا: خانم مدرس‌زاده، از [آوای مستان](https://avayemastan.deklame.net/hafez/).
- فونت: وزیرمتن (SIL OFL).
- مجوز MIT این پروژه فقط **کد** را پوشش می‌دهد. اشعار حافظ آزادند، اما دربارهٔ تعبیرها و صداها پیش از انتشار عمومی از صاحبانشان مطمئن شو.

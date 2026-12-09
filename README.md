# 🍉 فال حافظ شب یلدا
.

![پیش‌نمایش](docs/preview.jpg)

## امکانات
- هر ۴۹۵ غزل با تعبیر و صدای خوانش (صدا آنلاین پخش می‌شود)
- فال تصادفی بدون تکرار پشت‌سرهم، یا انتخاب غزل با شماره
- کارت استوری ۱۰۸۰×۱۹۲۰، کپی شعر، لینک مستقیم هر غزل (`?g=23`)
- شمارش معکوس تا ۳۰ آذر
- PWA: بعد از اولین بازدید بدون اینترنت باز می‌شود
- راست‌به‌چپ، قابل استفاده با صفحه‌کلید، احترام به «کاهش حرکت»
- بدون فریم‌ورک، بدون ردیاب، بدون سرور


## اجرای محلی
```bash
python3 -m http.server 8000 -d site
```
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


#!/usr/bin/env python3
"""ساخت و اعتبارسنجی site/data/hafez.json از فایل hafez/data/hafez.json مخزن kavehbc/hafez.

اجرا:  python3 scripts/build_data.py مسیر/hafez.json
"""
import json
import re
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "site" / "data" / "hafez.json"
TOTAL = 495
SOURCE = "kavehbc/hafez (متن و تعبیر: HafezFaalDatabase، خوانش: خانم مدرس‌زاده)"
ZWNJ = "‌"


def fix_spacing(text, verbs=False):
    """نیم‌فاصلهٔ ازدست‌رفته را برمی‌گرداند.

    پیشوند «می» فقط در نثر (verbs=True) اصلاح می‌شود، چون در شعر حافظ
    «می» اغلب خودِ شراب است.
    """
    text = re.sub(r" (ها|های|هایی)(?!\w)", ZWNJ + r"\1", text.strip())
    if verbs:
        text = re.sub(r"(?<!\w)(ن?می) (?=\w)", r"\1" + ZWNJ, text)
    return text


def normalize(raw):
    lines = [fix_spacing(line) for line in raw.get("poem", []) if line.strip()]
    meaning = fix_spacing(raw.get("interpretation") or "", verbs=True)
    if len(lines) < 2 or not meaning:
        raise ValueError(f"غزل {raw.get('id')}: شعر یا تعبیر ناقص است")
    return {
        "id": int(raw["id"]),
        "poem": lines,
        "interpretation": meaning,
        "alt": fix_spacing(raw.get("alt_interpretation") or "", verbs=True),
        "mp3": (raw.get("mp3") or "").strip(),
    }


def build(rows, total=TOTAL):
    poems = sorted((normalize(r) for r in rows), key=lambda p: p["id"])
    if [p["id"] for p in poems] != list(range(1, total + 1)):
        raise ValueError(f"شماره‌ها باید دقیقاً ۱ تا {total} باشند")
    return poems


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    poems = build(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")))
    OUT.write_text(
        json.dumps({"source": SOURCE, "poems": poems}, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"{len(poems)} غزل -> {OUT}")
    print("تعبیر دوم دارند:", sum(bool(p["alt"]) for p in poems))
    print("تعداد مصرع فرد:", [p["id"] for p in poems if len(p["poem"]) % 2])


if __name__ == "__main__":
    main()

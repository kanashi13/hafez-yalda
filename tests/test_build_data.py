import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from build_data import build, fix_spacing  # noqa: E402


class BuildDataTest(unittest.TestCase):
    def test_spacing(self):
        self.assertEqual(fix_spacing("مشکل ها"), "مشکل\u200cها")
        self.assertEqual(fix_spacing("می باقی"), "می باقی")
        self.assertEqual(fix_spacing("می رسید", verbs=True), "می\u200cرسید")

    def test_rejects_missing_poem(self):
        with self.assertRaises(ValueError):
            build([{"id": 2, "poem": ["a", "b"], "interpretation": "x"}], total=1)

    def test_shipped_data_is_complete(self):
        poems = json.loads((ROOT / "site/data/hafez.json").read_text(encoding="utf-8"))["poems"]
        self.assertEqual([p["id"] for p in poems], list(range(1, 496)))
        for p in poems:
            self.assertTrue(len(p["poem"]) >= 2 and p["interpretation"], p["id"])


if __name__ == "__main__":
    unittest.main()

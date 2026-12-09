// ساخت کارت ۱۰۸۰×۱۹۲۰ برای استوری، مستقیم روی canvas (بدون کتابخانه).
import { couplets, toFa } from './core.js';

const FONT = 'Vazirmatn, Tahoma, "Noto Naskh Arabic", sans-serif';

export async function makeStory(poem) {
  await document.fonts.load('48px Vazirmatn').catch(() => {});
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1920;
  const g = c.getContext('2d');
  g.fillStyle = '#1F1A2E'; g.fillRect(0, 0, 1080, 1920);

  // قاب ارسی
  const frame = inset => {
    g.beginPath();
    g.moveTo(inset, 1840 - inset + 60);
    g.lineTo(inset, 420);
    g.quadraticCurveTo(inset, 80 + inset - 60, 540, 40 + inset);
    g.quadraticCurveTo(1080 - inset, 80 + inset - 60, 1080 - inset, 420);
    g.lineTo(1080 - inset, 1840 - inset + 60);
    g.closePath();
  };
  frame(60); g.fillStyle = '#2a2139'; g.fill();
  g.lineWidth = 8; g.strokeStyle = '#C79A4A'; g.stroke();
  frame(82); g.lineWidth = 3; g.strokeStyle = '#3D6B3A'; g.stroke();

  g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const text = (s, y, size, color, weight = 400) => {
    g.fillStyle = color;
    g.font = `${weight} ${size}px ${FONT}`;
    g.fillText(s, 540, y, 880); // عرض بیشینه تا مصرع بلند از قاب بیرون نزند
  };
  text('فال حافظ شب یلدا', 280, 68, '#C79A4A', 700);
  text(`غزل شمارهٔ ${toFa(poem.id)}`, 380, 40, '#F6EBD5');

  const shown = couplets(poem.poem).slice(0, 5);
  let y = 960 - (shown.length * 210) / 2 + 60;
  for (const pair of shown) {
    pair.forEach((line, i) => text(line, y + i * 72, 44, '#F6EBD5'));
    y += 210;
  }
  if (couplets(poem.poem).length > shown.length) text('…', y - 30, 56, '#C79A4A');

  // دانه‌های انار
  for (let i = -3; i <= 3; i++) {
    g.beginPath(); g.arc(540 + i * 52, 1660, i ? 11 : 17, 0, Math.PI * 2);
    g.fillStyle = i % 2 ? '#D8435A' : '#9E1B32'; g.fill();
  }
  text('یلدات مبارک 🍉', 1750, 48, '#C79A4A', 700);

  return new Promise((ok, fail) =>
    c.toBlob(b => (b ? ok(b) : fail(new Error('canvas'))), 'image/png'));
}

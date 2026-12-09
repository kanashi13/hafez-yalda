// منطق خالص برنامه؛ بدون DOM تا با node --test آزمایش شود.

/** عدد تصادفی بدون سوگیری در بازهٔ [0, n) */
export function randomIndex(n, rng = a => crypto.getRandomValues(a)) {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do rng(buf); while (buf[0] >= limit);
  return buf[0] % n;
}

/** فال تازه، متفاوت از فال قبلی */
export function pickPoem(poems, previousId, rng) {
  const pool = poems.length > 1 ? poems.filter(p => p.id !== previousId) : poems;
  return pool[randomIndex(pool.length, rng)];
}

export const toFa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

/** مصرع‌ها را دوتا دوتا به بیت تبدیل می‌کند */
export function couplets(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i += 2) out.push(lines.slice(i, i + 2));
  return out;
}

const persian = new Intl.DateTimeFormat('en-US-u-ca-persian', { month: 'numeric', day: 'numeric' });

/** تعداد روز تا ۳۰ آذر (۰ یعنی امشب یلداست) */
export function daysToYalda(now = new Date()) {
  const noon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  for (let i = 0; i < 380; i++) {
    const d = new Date(noon);
    d.setDate(noon.getDate() + i);
    const p = Object.fromEntries(persian.formatToParts(d).map(x => [x.type, x.value]));
    if (+p.month === 9 && +p.day === 30) return i;
  }
  return null;
}

export function shareText(poem) {
  return `فال حافظ، غزل شمارهٔ ${toFa(poem.id)}\n\n` +
    couplets(poem.poem).map(c => c.join('\n')).join('\n\n');
}

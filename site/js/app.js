import { pickPoem, couplets, toFa, daysToYalda, shareText } from './core.js';
import { makeStory } from './story.js';

const $ = id => document.getElementById(id);
let poems = [], current = null, soundOn = false, audioCtx;

const say = message => { $('status').textContent = message; };

async function loadData() {
  const res = await fetch('data/hafez.json');
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

// ترتیب منابع صدا: نسخهٔ فشردهٔ خود سایت، مخزن گیت‌هاب، و لینک اصلی
const RAW = 'https://raw.githubusercontent.com/kavehbc/hafez/0b37a285fa4a4a9419d17bca3a6b62e193dc7129/data/audio';
let queue = [];

function nextSource() {
  const src = queue.shift();
  if (src) $('audio').src = src;
  return Boolean(src);
}

function setAudio(poem) {
  const file = `${String(poem.id).padStart(4, '0')}.mp3`;
  queue = [`audio/${file}`, `${RAW}/${file}`, poem.mp3].filter(Boolean);
  $('audio').pause();
  nextSource();
}

function show(poem, push = true) {
  current = poem;
  $('intro').hidden = true;
  $('result').hidden = false;
  $('title').textContent = `غزل شمارهٔ ${toFa(poem.id)}`;
  $('poem').replaceChildren(...couplets(poem.poem).map(pair => {
    const p = document.createElement('p');
    p.className = 'couplet';
    p.append(...pair.map(line => Object.assign(document.createElement('span'), { textContent: line })));
    return p;
  }));
  $('meaning').textContent = poem.interpretation || '';
  $('meaning-box').hidden = !poem.interpretation;
  $('meaning-box').open = false;

  $('alt').textContent = poem.alt || '';
  setAudio(poem);

  if (push) history.pushState(null, '', `?g=${poem.id}`);
  say('');
  $('result').focus({ preventScroll: true });
  scrollTo(0, 0);
}

function home() {
  $('audio').pause();
  $('result').hidden = true;
  $('intro').hidden = false;
}

function route() {
  const id = Number(new URLSearchParams(location.search).get('g'));
  const poem = poems.find(p => p.id === id);
  if (poem) show(poem, false); else home();
}

// آرپژ کوتاهِ سنتورمانند، بدون فایل صوتی
function chime() {
  if (!soundOn) return;
  audioCtx ??= new AudioContext();
  [293.7, 370, 440, 587.3].forEach((freq, i) => {
    const t = audioCtx.currentTime + i * 0.14;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 1.3);
  });
}

function draw() {
  const button = $('draw');
  button.disabled = true;
  button.classList.add('shuffling');
  chime();
  setTimeout(() => {
    button.disabled = false;
    button.classList.remove('shuffling');
    show(pickPoem(poems, current?.id));
  }, 900);
}

async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); say(done); }
  catch { say('کپی نشد؛ متن را دستی انتخاب کن.'); }
}

async function story() {
  say('در حال ساخت کارت…');
  try {
    const blob = await makeStory(current);
    const name = `hafez-yalda-${current.id}.png`;
    const file = new File([blob], name, { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); say(''); return; }
      catch (e) { if (e.name === 'AbortError') { say(''); return; } }
    }
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
    say('کارت دانلود شد.');
  } catch {
    say('ساخت کارت ناموفق بود.');
  }
}

$('draw').addEventListener('click', draw);
$('again').addEventListener('click', () => { history.pushState(null, '', location.pathname); home(); $('draw').focus(); say(''); });
$('copy').addEventListener('click', () => copy(shareText(current), 'شعر کپی شد.'));
$('link').addEventListener('click', () => copy(location.href, 'لینک کپی شد.'));
$('story').addEventListener('click', story);
$('audio').addEventListener('error', () => {
  if (nextSource()) $('audio').play().catch(() => {});
  else say('صدا در دسترس نیست؛ اتصال اینترنت را بررسی کن.');
});
$('pick').addEventListener('submit', e => {
  e.preventDefault();
  const poem = poems.find(p => p.id === Number($('number').value));
  if (poem) show(poem); else say(`عددی از ۱ تا ${toFa(poems.length)} وارد کن.`);
});
$('sound').addEventListener('click', e => {
  soundOn = !soundOn;
  e.target.textContent = `صدا: ${soundOn ? 'روشن' : 'خاموش'}`;
  e.target.setAttribute('aria-pressed', soundOn);
  chime();
});
addEventListener('popstate', route);

const days = daysToYalda();
$('countdown').textContent = days === 0 ? 'امشب شب یلداست 🍉' : days ? `${toFa(days)} شب تا یلدا` : '';

try {
  const data = await loadData();
  poems = data.poems;
  $('source').textContent = `منبع: ${data.source}`;
  $('draw').disabled = false;
  route();
} catch {
  say('دیتای فال بارگذاری نشد. صفحه را دوباره باز کن.');
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

'use strict';
/* ============================================================
   نئوتَب دیجی‌جو | DIGijoo NeoTab — نسخهٔ 1.2.0
   ساخته‌شده توسط دیجی‌جو | DIGijoo
   آپارات: https://www.aparat.com/DIGijoo
   یوتیوب: https://www.youtube.com/@DIGijoo-ai
   همهٔ لینک‌ها: https://bioe.ir/digijoo
   © DIGijoo — همهٔ حقوق محفوظ است.
============================================================ */

(function () {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@300;400;500;600;700;800&display=swap';
  document.head.appendChild(l);
})();

const Store = {
  isChrome: typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local,
  async get(key, fallback) {
    if (this.isChrome) return new Promise(res => chrome.storage.local.get([key], r => res(r[key] !== undefined ? r[key] : fallback)));
    try { const raw = localStorage.getItem(key); return raw !== null ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  },
  async set(key, value) {
    if (this.isChrome) return new Promise(res => chrome.storage.local.set({ [key]: value }, res));
    localStorage.setItem(key, JSON.stringify(value));
  },
  async remove(key) {
    if (this.isChrome) return new Promise(res => chrome.storage.local.remove([key], res));
    localStorage.removeItem(key);
  }
};

const $ = id => document.getElementById(id);
const uid = () => 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
const pad2 = n => String(n).padStart(2, '0');
const faDigits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const toEn = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
const escAttr = s => esc(s).replace(/"/g, '&quot;');
const safeUrl = u => {
  try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : null; }
  catch (e) { return null; }
};
/* ---------- دیجی‌جو ---------- */
const DIGIJOO = {
  version: '1.2.0',
  donate: 'https://donito.me/tahabavand',
  aparatRss: 'https://www.aparat.com/rss/DIGijoo',
  links: [
    { name: 'آپارات', icon: '▶️', url: 'https://www.aparat.com/DIGijoo' },
    { name: 'یوتیوب', icon: '📺', url: 'https://www.youtube.com/@DIGijoo-ai' },
    { name: 'تلگرام', icon: '✈️', url: 'https://t.me/DIGijoo_AI' },
    { name: 'بله', icon: '💬', url: 'https://ble.ir/DIGijoo' },
    { name: 'روبیکا', icon: '🟣', url: 'https://rubika.ir/DIGijoo' },
    { name: 'اینستاگرام', icon: '📸', url: 'https://www.instagram.com/digi_joo' },
    { name: 'مای‌دات', icon: '🐦', url: 'https://mydot.one/DIGijoo' },
    { name: 'ایکس', icon: '𝕏', url: 'https://x.com/DIGijoo_AI' },
    { name: 'همهٔ لینک‌ها', icon: '🔗', url: 'https://bioe.ir/digijoo' },
    { name: 'گیت‌هاب', icon: '🐙', url: 'https://github.com/DIGijoo/DIGijoo-NeoTab' }
  ]
};
const FAV = d => `https://www.google.com/s2/favicons?sz=64&domain=${d}`;
const faviconFor = url => { try { return FAV(new URL(url).hostname); } catch (e) { return ''; } };
const dayOfYear = () => Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
const safe = (name, fn) => { try { fn(); } catch (e) { console.warn('نئوتَب — مشکل در ' + name + ':', e); } };
function domainName(url) {
  try { const h = new URL(url).hostname.replace(/^www\./, ''); return h.split('.')[0] || h; }
  catch (e) { return ''; }
}
function openHere(url) { location.href = url; }
function toast(msg, icon = '✓') {
  const t = document.createElement('div'); t.className = 'toast';
  const ic = document.createElement('span'); ic.className = 't-icon'; ic.textContent = icon;
  const tx = document.createElement('span'); tx.textContent = msg;
  t.appendChild(ic); t.appendChild(tx);
  $('toasts').appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 320); }, 2300);
}

/* ---------- دادهها ---------- */
const DEFAULT_AI_APPS = [
  { id: 'gemini', name: 'Gemini', url: 'https://gemini.google.com/', icon: FAV('gemini.google.com') },
  { id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', icon: FAV('chatgpt.com') },
  { id: 'claude', name: 'Claude', url: 'https://claude.ai/', icon: FAV('claude.ai') },
  { id: 'deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com/', icon: FAV('deepseek.com') },
  { id: 'qwen', name: 'Qwen', url: 'https://chat.qwen.ai/', icon: FAV('qwen.ai') },
  { id: 'perplexity', name: 'Perplexity', url: 'https://www.perplexity.ai/', icon: FAV('perplexity.ai') },
  { id: 'midjourney', name: 'Midjourney', url: 'https://www.midjourney.com/', icon: FAV('midjourney.com') },
  { id: 'suno', name: 'Suno', url: 'https://suno.com/', icon: FAV('suno.com') },
  { id: 'runway', name: 'Runway', url: 'https://runwayml.com/', icon: FAV('runwayml.com') },
  { id: 'poe', name: 'Poe', url: 'https://poe.com/', icon: FAV('poe.com') }
];
const SEARCH_ENGINES = {
  google:     { name: 'Google',     icon: FAV('google.com'),        url: q => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
  youtube:    { name: 'YouTube',    icon: FAV('youtube.com'),       url: q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` },
  perplexity: { name: 'Perplexity', icon: FAV('perplexity.ai'),     url: q => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
  chatgpt:    { name: 'ChatGPT',    icon: FAV('chatgpt.com'),       url: q => `https://chatgpt.com/?q=${encodeURIComponent(q)}` },
  gemini:     { name: 'Gemini',     icon: FAV('gemini.google.com'), url: () => 'https://gemini.google.com/app', copy: true },
  deepseek:   { name: 'DeepSeek',   icon: FAV('deepseek.com'),      url: () => 'https://chat.deepseek.com/', copy: true },
  qwen:       { name: 'Qwen',       icon: FAV('qwen.ai'),           url: () => 'https://chat.qwen.ai/', copy: true },
  bing:       { name: 'Bing',       icon: FAV('bing.com'),          url: q => `https://www.bing.com/search?q=${encodeURIComponent(q)}` },
  duckduckgo: { name: 'DuckDuckGo', icon: FAV('duckduckgo.com'),    url: q => `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
  aparat:     { name: 'آپارات',     icon: FAV('aparat.com'),        url: q => `https://www.aparat.com/result/${encodeURIComponent(q)}` },
  wikipedia:  { name: 'ویکی‌پدیا',  icon: FAV('fa.wikipedia.org'),  url: q => `https://fa.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}` }
};
const QUOTES = [
  { t: 'بشنو این نی چون شکایت می‌کند / از جدایی‌ها حکایت می‌کند', a: 'مولانا' },
  { t: 'هر کسی کو دور ماند از اصل خویش / باز جوید روزگارِ وصل خویش', a: 'مولانا' },
  { t: 'تو مگو ما را بدان شه بار نیست / با کریمان کارها دشوار نیست', a: 'مولانا' },
  { t: 'بیا تا گل برافشانیم و می در ساغر اندازیم / فلک را سقف بشکافیم و طرحی نو دراندازیم', a: 'حافظ' },
  { t: 'دوش وقت سحر از غصه نجاتم دادند / واندر آن ظلمت شب آب حیاتم دادند', a: 'حافظ' },
  { t: 'مژده ای دل که مسیحا نفسی می‌آید / که ز انفاس خوشش بوی کسی می‌آید', a: 'حافظ' },
  { t: 'رسید مژده که ایام غم نخواهد ماند / چنان نماند چنین نیز هم نخواهد ماند', a: 'حافظ' },
  { t: 'هر آن کسی که در این حلقه نیست زنده به عشق / بر او نمرده به فتوای من نماز کنید', a: 'حافظ' },
  { t: 'بنی‌آدم اعضای یک پیکرند / که در آفرینش ز یک گوهرند', a: 'سعدی' },
  { t: 'درخت دوستی بنشان که کام دل به بار آرد / نهال دشمنی برکن که رنج بی‌شمار آرد', a: 'سعدی' },
  { t: 'توانا بود هر که دانا بود / ز دانش دل پیر برنا بود', a: 'فردوسی' },
  { t: 'بسی رنج بردم در این سال سی / عجم زنده کردم بدین پارسی', a: 'فردوسی' },
  { t: 'این قافلهٔ عمر عجب می‌گذرد / دریاب دمی که با طرب می‌گذرد', a: 'خیام' },
  { t: 'بر دار دل از غم جهان غم مخور / بنشین و دم غنیمت شمار غم مخور', a: 'خیام' },
  { t: 'زندگی خالی نیست / مهربانی هست، سیب هست، ایمان هست', a: 'سهراب سپهری' },
  { t: 'اهل کاشانم و روزگارم بد نیست / تکه نانی دارم، خرده هوشی، سر سوزن ذوقی', a: 'سهراب سپهری' },
  { t: 'من از نهایت شب حرف می‌زنم / من از نهایت تاریکی حرف می‌زنم', a: 'فروغ فرخزاد' },
  { t: 'آمدی جانم به قربانت ولی حالا چرا / بی‌دلی می‌خواستی با غمزه و ادا چرا', a: 'شهریار' },
  { t: 'هر که نامخت از گذشت روزگار / نیز ناموزد ز هیچ آموزگار', a: 'نظامی گنجوی' },
  { t: 'زبان سرخ سر سبز می‌دهد بر باد', a: 'سعدی' },
  { t: 'کم گوی و گزیده گوی چون دُر / تا ز اندک تو جهان شود پُر', a: 'نظامی گنجوی' },
  { t: 'دلا بسوز که سوز تو کارها بکند / نیاز نیم شبی دفع صد بلا بکند', a: 'حافظ' },
  { t: 'چو عضوی به درد آورَد روزگار / دگر عضوها را نمانَد قرار', a: 'سعدی' },
  { t: 'از صدای سخن عشق ندیدم خوش‌تر / یادگاری که در این گنبد دوّار بمانَد', a: 'حافظ' },
  { t: 'هر که را اسرار حق آموختند / مهر کردند و دهانش دوختند', a: 'حافظ' },
  { t: 'بیا که قصر امل سخت سست‌بنیاد است / بیار باده که بنیاد عمر بر باد است', a: 'حافظ' },
  { t: 'من نه آنم که زبونی کشم از چرخ فلک / من آنم که ز چرخ فلک زبونی کشَم', a: 'مولانا' },
  { t: 'عمری است که در طلب جانانیم / جانانیم و در طلب جانانیم', a: 'مولانا' }
];
const WMO = {
  0:['صاف و آفتابی','☀️','🌕'],1:['بیشتر صاف','🌤️','🌖'],2:['نیمه‌ابری','⛅','☁️'],3:['ابری','☁️','☁️'],
  45:['مه‌آلود','🌫️','🌫️'],48:['مه یخ‌زده','🌫️','🌫️'],
  51:['نم‌نم باران','🌦️','🌧️'],53:['نم‌نم باران','🌦️','🌧️'],55:['نم‌نم شدید','🌧️','🌧️'],
  61:['باران ملایم','🌦️','🌧️'],63:['باران','🌧️','🌧️'],65:['باران شدید','🌧️','🌧️'],
  66:['باران یخ‌زده','🌧️','🌧️'],67:['باران یخ‌زده','🌧️','🌧️'],
  71:['برف ملایم','🌨️','🌨️'],73:['برف','❄️','❄️'],75:['برف شدید','❄️','❄️'],77:['دانه‌برف','🌨️','🌨️'],
  80:['رگبار ملایم','🌦️','🌧️'],81:['رگبار','🌧️','🌧️'],82:['رگبار شدید','⛈️','⛈️'],
  85:['بارش برف','🌨️','🌨️'],86:['بارش برف','❄️','❄️'],
  95:['رعد و برق','⛈️','⛈️'],96:['تگرگ و رعد','⛈️','⛈️'],99:['تگرگ شدید','⛈️','⛈️']
};
function feelText(t) {
  if (t >= 45) return '🥵 کورهٔ آتش! بیرون نرو، خطر گرمازدگی';
  if (t >= 38) return '🔥 داغِ داغ! سایه و آب یخ فراموش نشه';
  if (t >= 32) return '☀️ خیلی گرمه — کلاه و عینک یادت نره';
  if (t >= 26) return '🌞 گرم و دلچسب، مواظب آفتاب باش';
  if (t >= 19) return '😊 هوای عالی! یه پیاده‌روی می‌چسبه';
  if (t >= 12) return '🍃 خنک و مطبوع — یه ژاکت سبک بردار';
  if (t >= 5)  return '🧥 سرده! لباس گرم بپوش';
  if (t >= -5) return '🥶 یخبندان! کلاه و دستکش یادت نره';
  return '❄️ استخون‌سوز! تا می‌تونی بیرون نرو';
}
const GREETINGS = [
  { emoji: '🌅', ph: ['صبح بخیر', 'طلوع مبارک', 'روزت پر از انرژی'] },
  { emoji: '☀️', ph: ['ظهر بخیر', 'نیمروز خوش', 'پرقدرت ادامه بده'] },
  { emoji: '🌇', ph: ['عصر بخیر', 'عصرت قشنگ', 'یه چای بچسبه'] },
  { emoji: '🌙', ph: ['شب بخیر', 'شب آرامی داشته باشی', 'خسته نباشی'] }
];
const WORLD_CITIES = [
  { name: 'تهران', country: 'ایران', tz: 'Asia/Tehran' },
  { name: 'دبی', country: 'امارات', tz: 'Asia/Dubai' },
  { name: 'استانبول', country: 'ترکیه', tz: 'Europe/Istanbul' },
  { name: 'لندن', country: 'انگلستان', tz: 'Europe/London' },
  { name: 'نیویورک', country: 'آمریکا', tz: 'America/New_York' },
  { name: 'توکیو', country: 'ژاپن', tz: 'Asia/Tokyo' }
];
const IRAN_CITIES = {
  'تهران': [['تهران',35.6892,51.389],['شهریار',35.6596,51.0596],['اسلامشهر',35.5445,51.2303],['پردیس',35.7467,51.8065],['ورامین',35.3252,51.6472]],
  'البرز': [['کرج',35.8327,50.9915],['فردیس',35.7214,51.0148],['نظرآباد',35.9553,50.6078],['هشتگرد',35.9683,50.6881]],
  'اصفهان': [['اصفهان',32.6546,51.668],['کاشان',33.985,51.4099],['خمینی‌شهر',32.7002,51.5211],['نجف‌آباد',32.6344,51.3667],['گلپایگان',33.4536,50.2884]],
  'فارس': [['شیراز',29.5918,52.5837],['مرودشت',29.8742,52.8025],['کازرون',29.35,51.65],['جهرم',28.5,53.56],['لار',27.6811,54.3403]],
  'خراسان رضوی': [['مشهد',36.2605,59.6168],['نیشابور',36.2133,58.7958],['سبزوار',36.2126,57.6819],['تربت حیدریه',35.27,59.22],['قوچان',37.106,58.5095]],
  'آذربایجان شرقی': [['تبریز',38.08,46.2919],['مراغه',37.385,46.2411],['مرند',38.43,45.77],['اهر',38.4774,47.0699],['میانه',37.398,47.7151]],
  'آذربایجان غربی': [['ارومیه',37.5527,45.0761],['خوی',38.55,44.95],['بوکان',36.52,46.2],['مهاباد',36.75,45.72],['میاندوآب',36.9694,46.1027]],
  'خوزستان': [['اهواز',31.3183,48.6706],['آبادان',30.34,48.3],['دزفول',32.38,48.4],['اندیمشک',32.46,48.35],['بندر ماهشهر',30.56,49.16],['بهبهان',30.5959,50.2417]],
  'گیلان': [['رشت',37.2808,49.5832],['بندر انزلی',37.47,49.46],['لاهیجان',37.21,50.0],['تالش',37.8,48.9],['رودسر',37.1376,50.288]],
  'مازندران': [['ساری',36.5659,53.0583],['بابل',36.55,52.68],['آمل',36.47,52.35],['چالوس',36.65,51.42],['نوشهر',36.65,51.5],['قائم‌شهر',36.4631,52.86]],
  'قم': [['قم',34.6401,50.8764],['کهک',34.39,50.85]],
  'قزوین': [['قزوین',36.27,50.0],['تاکستان',36.06,49.7],['آبیک',36.04,50.53],['بوئین‌زهرا',35.767,50.0577]],
  'زنجان': [['زنجان',36.6736,48.4787],['ابهر',36.14,49.22],['خرمدره',36.21,49.19],['قیدار',36.1244,48.5911]],
  'همدان': [['همدان',34.7988,48.5146],['ملایر',34.3,48.82],['نهاوند',34.19,48.38],['تویسرکان',34.55,48.45],['اسدآباد',34.7827,48.1186]],
  'کردستان': [['سنندج',35.3097,46.9988],['سقز',36.25,46.27],['مریوان',35.52,46.18],['بانه',35.99,45.88],['قروه',35.1678,47.8038]],
  'کرمانشاه': [['کرمانشاه',34.3142,47.065],['اسلام‌آباد غرب',34.11,46.52],['سنقر',34.78,47.6],['هرسین',34.2719,47.5861],['پاوه',35.0434,46.3565]],
  'لرستان': [['خرم‌آباد',33.4878,48.3559],['بروجرد',33.9,48.75],['دورود',33.49,49.07],['الیگودرز',33.4,49.69],['کوهدشت',33.535,47.6061]],
  'مرکزی': [['اراک',34.0917,49.6892],['ساوه',35.02,50.36],['خمین',33.64,50.08],['محلات',33.91,50.46],['دلیجان',33.9903,50.6838]],
  'اردبیل': [['اردبیل',38.2465,48.2934],['پارس‌آباد',39.64,47.91],['خلخال',37.62,48.53],['مشگین‌شهر',38.4,47.68],['گرمی',39.0372,48.0797]],
  'بوشهر': [['بوشهر',28.9234,50.8203],['برازجان',29.27,51.21],['گناوه',29.57,50.51],['عسلویه',27.47,52.61],['کنگان',27.8377,52.063]],
  'چهارمحال و بختیاری': [['شهرکرد',32.3256,50.8644],['بروجن',31.97,51.29],['فارسان',32.25,50.57],['لردگان',31.51,50.83],['سامان',31.9383,50.9122]],
  'هرمزگان': [['بندرعباس',27.1865,56.2808],['میناب',27.15,57.07],['قشم',26.96,56.27],['بندر لنگه',26.56,54.88],['کیش',26.55,53.98]],
  'ایلام': [['ایلام',33.6374,46.4227],['دهلران',32.69,47.26],['مهران',33.12,46.16],['آبدانان',32.99,47.42],['دره‌شهر',33.1397,47.3761]],
  'کهگیلویه و بویراحمد': [['یاسوج',30.6682,51.588],['دوگنبدان',30.36,50.8],['دهدشت',30.79,50.56],['سی‌سخت',30.87,51.45]],
  'گلستان': [['گرگان',36.8387,54.4348],['گنبد کاووس',37.25,55.17],['علی‌آباد کتول',36.91,54.86],['بندر ترکمن',36.9,54.07],['آق‌قلا',37.01,54.45]],
  'خراسان شمالی': [['بجنورد',37.475,57.3333],['شیروان',37.4,57.93],['اسفراین',37.08,57.51],['آشخانه',37.56,56.92],['جاجرم',36.95,56.38]],
  'خراسان جنوبی': [['بیرجند',32.8649,59.2262],['طبس',33.6,56.92],['قائن',33.72,59.18],['فردوس',34.02,58.17],['نهبندان',31.54,60.03]],
  'کرمان': [['کرمان',30.2839,57.0834],['سیرجان',29.45,55.68],['رفسنجان',30.4,55.99],['جیرفت',28.68,57.74],['بم',29.106,58.357],['زرند',30.81,56.56],['شهربابک',30.1164,55.1186]],
  'سیستان و بلوچستان': [['زاهدان',29.4963,60.8629],['زابل',31.03,61.5],['چابهار',25.2919,60.643],['ایرانشهر',27.2,60.68],['سراوان',27.37,62.33],['خاش',28.2211,61.2158]],
  'سمنان': [['سمنان',35.5729,53.3971],['شاهرود',36.4182,54.9763],['دامغان',36.16,54.34],['گرمسار',35.25,52.34],['مهدی‌شهر',35.7,53.35]],
  'یزد': [['یزد',31.8974,54.3569],['میبد',32.25,54.02],['اردکان',32.31,54.02],['بافق',31.61,55.4],['مهریز',31.5917,54.4311]]
};
const UNITS = {
  length: { name: 'طول', units: [['m','متر',1],['km','کیلومتر',1000],['cm','سانتی‌متر',0.01],['mm','میلی‌متر',0.001],['mi','مایل',1609.344],['ft','فوت',0.3048],['in','اینچ',0.0254]] },
  weight: { name: 'وزن', units: [['kg','کیلوگرم',1],['g','گرم',0.001],['t','تن',1000],['lb','پوند',0.45359237],['oz','اونس',0.028349523]] },
  speed:  { name: 'سرعت', units: [['kmh','کیلومتر/ساعت',1],['ms','متر/ثانیه',3.6],['mph','مایل/ساعت',1.609344],['kn','گره',1.852]] },
  temp:   { name: 'دما', units: [['c','سلسیوس'],['f','فارنهایت'],['k','کلوین']] }
};
const DEFAULT_WIDGETS = { aparat:true, ai:true, weather:true, focus:true, todo:true, calendar:true, notes:true,
  worldclock:true, calc:true, stopwatch:true, converter:true, system:true,
  quote:true, seconds:true, sideLeft:true, sideRight:true };
const DEFAULT_LAYOUT = {
  right: ['calc', 'stopwatch', 'converter', 'system', 'worldclock'],
  left:  ['aparat', 'ai', 'weather', 'focus', 'todo', 'calendar', 'notes']
};
const ALL_WIDGETS = [...DEFAULT_LAYOUT.right, ...DEFAULT_LAYOUT.left];

const state = {
  aiApps: [], linksRoot: null, notes: '', todos: [], path: ['root'],
  settings: {
    name: '', defaultEngine: 'google',
    font: "'Vazirmatn','Segoe UI',Tahoma,sans-serif",
    blur: 12, opacity: 12, theme: 'auto', style: 'glass', perf: false,
    bgType: null, bgData: null, weatherLoc: null,
    accent: '', clockFormat: '24', aparatCount: 5, autofocus: true,
    widgets: { ...DEFAULT_WIDGETS }, collapsed: {},
    layout: JSON.parse(JSON.stringify(DEFAULT_LAYOUT))
  }
};
const defaultLinksRoot = () => ({ id: 'root', type: 'folder', name: 'root', children: [] });

async function init() {
  const savedAi = await Store.get('aiApps', DEFAULT_AI_APPS);
  state.aiApps = (Array.isArray(savedAi) ? savedAi : DEFAULT_AI_APPS)
    .map(a => { const u = a && safeUrl(a.url || ''); return u ? { id: a.id || uid(), name: String(a.name || 'دستیار'), url: u, icon: safeUrl(a.icon || '') || faviconFor(u) } : null; })
    .filter(Boolean);
  const savedLinks = await Store.get('linksRoot', null);
  state.linksRoot = (savedLinks && Array.isArray(savedLinks.children)) ? savedLinks : { id: 'root', type: 'folder', name: 'root', children:
    DIGIJOO.links.slice(0, 8).map(l => ({ id: uid(), type: 'link', name: 'دیجی‌جو در ' + l.name, url: l.url, icon: faviconFor(l.url) })) };
  if (!savedLinks) await Store.set('linksRoot', state.linksRoot);
  const savedNotes = await Store.get('notes', '');
  state.notes = typeof savedNotes === 'string' ? savedNotes : '';
  const savedTodos = await Store.get('todos', []);
  state.todos = (Array.isArray(savedTodos) ? savedTodos : [])
    .filter(t => t && typeof t.text === 'string' && t.text.trim())
    .map(t => ({ id: t.id || uid(), text: t.text, done: !!t.done }));
  const saved = await Store.get('settings', {});
  state.settings = Object.assign(state.settings, saved);
  state.settings.widgets = Object.assign({ ...DEFAULT_WIDGETS }, saved.widgets || {});
  state.settings.collapsed = saved.collapsed || {};
  const lay = saved.layout || {};
  const cleanSide = a => Array.isArray(a) ? [...new Set(a.filter(w => ALL_WIDGETS.includes(w)))] : [];
  state.settings.layout = { right: cleanSide(lay.right), left: cleanSide(lay.left) };
  if (!state.settings.layout.right.length && !state.settings.layout.left.length)
    state.settings.layout = JSON.parse(JSON.stringify(DEFAULT_LAYOUT));
  state.settings.widgets.aparat = true; /* بخش آپارات حذف نمی‌شود */
  if (!state.settings.collapsed || typeof state.settings.collapsed !== 'object') state.settings.collapsed = {};
  delete state.settings.collapsed.aparat;
  const clampNum = (v, lo, hi, dflt) => { const n = +v; return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt; };
  state.settings.blur = clampNum(state.settings.blur, 0, 30, 12);
  state.settings.opacity = clampNum(state.settings.opacity, 4, 30, 12);
  state.settings.aparatCount = Math.round(clampNum(state.settings.aparatCount, 3, 6, 5));
  if (!SEARCH_ENGINES[state.settings.defaultEngine]) state.settings.defaultEngine = 'google';
  if (typeof state.settings.name !== 'string') state.settings.name = '';
  if (state.settings.weatherLoc && !(isFinite(+state.settings.weatherLoc.lat) && isFinite(+state.settings.weatherLoc.lon)))
    state.settings.weatherLoc = null;
  state.settings.layout.left = state.settings.layout.left.filter(w => !state.settings.layout.right.includes(w));
  ALL_WIDGETS.forEach(w => {
    const inR = state.settings.layout.right.includes(w);
    const inL = state.settings.layout.left.includes(w);
    if (!inR && !inL) {
      if (w === 'aparat') state.settings.layout.left.unshift(w);
      else (DEFAULT_LAYOUT.right.includes(w) ? state.settings.layout.right : state.settings.layout.left).push(w);
    }
  });

  safe('تم و سبک', applyTheme);
  safe('تنظیمات اولیه', applySettings);
  safe('چیدمان', applyLayout);
  safe('دستیارها', renderAi);
  safe('لینک‌ها', renderLinks);
  safe('جستجو', setupSearch);
  safe('ساعت', setupClock);
  safe('یادداشت', setupNotes);
  safe('کارها', setupTodos);
  safe('تایمر', setupFocus);
  safe('شعر', setupQuote);
  safe('تقویم', setupCalendar);
  safe('ساعت جهانی', setupWorldClock);
  safe('ماشین‌حساب', setupCalc);
  safe('کرونومتر', setupStopwatch);
  safe('تبدیل واحد', setupConverter);
  safe('سیستم', setupSystem);
  safe('جمع‌شوندگی', setupCollapse);
  safe('درگ ویجت‌ها', setupWidgetDrag);
  safe('دکمه‌های بالا/پایین', setupWidgetControls);
  safe('تنظیمات', setupSettings);
  safe('پنل‌ها', setupToggles);
  safe('میان‌برها', setupKeys);
  safe('درباره دیجی‌جو', renderAboutLinks);
  safe('ویدیوهای آپارات', setupAparat);
  safe('خوش‌آمد و حمایت', setupDigijooMeta);

  $('modal-overlay').addEventListener('click', e => { if (e.target.id === 'modal-overlay') closeModal(); });
  $('weather-chip').addEventListener('click', () => loadWeather(true));
  $('w-refresh').addEventListener('click', () => loadWeather(true));

  safe('آسمان', () => Sky.init());
  setTimeout(() => loadWeather(false), 400);
}
document.addEventListener('DOMContentLoaded', init);

function currentTheme() {
  const t = state.settings.theme;
  if (t !== 'auto') return t;
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return 'dawn';
  if (h >= 11 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}
function applyTheme() {
  document.body.dataset.theme = currentTheme();
  document.body.dataset.style = state.settings.style || 'glass';
  Sky.onTheme();
}

function applySettings() {
  const s = state.settings, r = document.documentElement.style;
  r.setProperty('--font-main', s.font);
  r.setProperty('--glass-blur', s.blur + 'px');
  r.setProperty('--glass-hi', `rgba(255,255,255,${Math.min(s.opacity * 1.8, 45) / 100})`);
  r.setProperty('--glass-lo', `rgba(255,255,255,${Math.max(s.opacity * 0.35, 2) / 100})`);
  if (s.accent) r.setProperty('--accent', s.accent); else r.removeProperty('--accent');

  const img = $('bg-image'), vid = $('bg-video');
  img.classList.add('hidden'); vid.classList.add('hidden'); vid.pause(); vid.removeAttribute('src');
  if (s.bgType === 'image' && s.bgData) { img.src = s.bgData; img.classList.remove('hidden'); }
  else if (s.bgType === 'video' && s.bgData) { vid.src = s.bgData; vid.classList.remove('hidden'); vid.play().catch(() => {}); }

  const W = s.widgets;
  const map = { ai:'ai-card', weather:'weather-card', focus:'focus-card', todo:'todo-card',
    calendar:'calendar-card', notes:'notes-card', worldclock:'worldclock-card', calc:'calc-card',
    stopwatch:'stopwatch-card', converter:'converter-card', system:'system-card', quote:'quote-line' };
  for (const k in map) { const el = $(map[k]); if (el) el.style.display = W[k] ? '' : 'none'; }
  document.body.classList.toggle('no-side-left', !W.sideLeft);
  document.body.classList.toggle('no-side-right', !W.sideRight);
  const sec = $('clock-sec'); if (sec) sec.style.display = W.seconds ? '' : 'none';
  document.body.classList.toggle('perf', !!s.perf);
  Sky.perf = !!s.perf;
  if (document.querySelector('.mv-btns')) updateMoveButtons();
}

function applyLayout() {
  const L = state.settings.layout;
  const right = $('side-right'), left = $('side-left');
  L.right.forEach(w => { const el = document.querySelector(`.widget[data-w="${w}"]`); if (el) right.appendChild(el); });
  L.left.forEach(w => { const el = document.querySelector(`.widget[data-w="${w}"]`); if (el) left.appendChild(el); });
}
function saveLayout() {
  state.settings.layout = {
    right: [...document.querySelectorAll('#side-right .widget')].map(w => w.dataset.w),
    left:  [...document.querySelectorAll('#side-left .widget')].map(w => w.dataset.w)
  };
  Store.set('settings', state.settings);
}

/* ---------- دکمه‌های ▲ ▼ ---------- */
function setupWidgetControls() {
  document.querySelectorAll('.widget').forEach(widget => {
    if (widget.querySelector('.mv-btns')) return;
    const head = widget.querySelector('.panel-head');
    const collapseBtn = head.querySelector('.collapse-btn');
    const wrap = document.createElement('span');
    wrap.className = 'mv-btns';
    const up = document.createElement('button');
    up.className = 'move-btn mv-up'; up.textContent = '▲'; up.title = 'انتقال به بالا';
    const down = document.createElement('button');
    down.className = 'move-btn mv-down'; down.textContent = '▼'; down.title = 'انتقال به پایین';
    wrap.appendChild(up); wrap.appendChild(down);
    head.insertBefore(wrap, collapseBtn);
    up.addEventListener('click', () => moveWidget(widget, -1));
    down.addEventListener('click', () => moveWidget(widget, 1));
  });
  updateMoveButtons();
}
function moveWidget(widget, dir) {
  const sibs = [...widget.parentElement.querySelectorAll('.widget')];
  const i = sibs.indexOf(widget);
  const target = sibs[i + dir];
  if (!target) return;
  if (dir === -1) widget.parentElement.insertBefore(widget, target);
  else target.after(widget);
  widget.classList.remove('bump'); void widget.offsetWidth; widget.classList.add('bump');
  saveLayout(); updateMoveButtons();
}
function updateMoveButtons() {
  document.querySelectorAll('.side-panel').forEach(panel => {
    const ws = [...panel.querySelectorAll('.widget')];
    ws.forEach((w, i) => {
      const up = w.querySelector('.mv-up'), down = w.querySelector('.mv-down');
      if (up) up.disabled = (i === 0);
      if (down) down.disabled = (i === ws.length - 1);
    });
  });
}

/* ---------- درگ — هم افقی (بین ستون‌ها) هم عمودی ---------- */
function setupWidgetDrag() {
  document.querySelectorAll('.widget .drag-handle').forEach(handle => {
    handle.addEventListener('pointerdown', e => {
      const widget = handle.closest('.widget');
      e.preventDefault();
      const startX = e.clientX, startY = e.clientY;
      const rect = widget.getBoundingClientRect();
      const offX = e.clientX - rect.left, offY = e.clientY - rect.top;
      let dragging = false, placeholder = null;

      const onMove = ev => {
        if (!dragging) {
          if (Math.abs(ev.clientX - startX) < 6 && Math.abs(ev.clientY - startY) < 6) return;
          dragging = true;
          document.body.classList.add('is-dragging');
          placeholder = document.createElement('div');
          placeholder.className = 'w-placeholder';
          placeholder.style.height = rect.height + 'px';
          widget.parentElement.insertBefore(placeholder, widget);
          widget.classList.add('dragging-float');
          widget.style.position = 'fixed';
          widget.style.width = rect.width + 'px';
          widget.style.left = rect.left + 'px';
          widget.style.top = rect.top + 'px';
          document.body.appendChild(widget);
        }
        widget.style.left = (ev.clientX - offX) + 'px';
        widget.style.top = (ev.clientY - offY) + 'px';

        let best = null, bestD = Infinity;
        document.querySelectorAll('.widget').forEach(w => {
          if (w === widget) return;
          const r = w.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const d = (ev.clientX - cx) ** 2 + (ev.clientY - cy) ** 2;
          if (d < bestD) { bestD = d; best = { w, cy }; }
        });
        if (best) {
          const target = best.w;
          if (ev.clientY < best.cy) target.parentElement.insertBefore(placeholder, target);
          else target.parentElement.insertBefore(placeholder, target.nextSibling);
        } else {
          const panels = [...document.querySelectorAll('.side-panel')];
          const p = panels.find(p => {
            const r = p.getBoundingClientRect();
            return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
          });
          if (p) p.appendChild(placeholder);
        }
      };

      const onUp = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointercancel', onUp);
        document.body.classList.remove('is-dragging');
        if (!dragging) return;
        widget.classList.remove('dragging-float');
        widget.style.cssText = '';
        placeholder.parentElement.insertBefore(widget, placeholder);
        placeholder.remove();
        saveLayout(); updateMoveButtons();
      };

      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
    });
  });
}

/* ---------- آسمان ---------- */
const Sky = {
  stars: [], meteors: [], starOp: 0, glow: '130,215,255', _next: 0, _sd: false, perf: false, cv: null,
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  init() {
    this.cv = $('sky'); this.ctx = this.cv.getContext('2d');
    const rs = () => {
      this.dpr = Math.min(devicePixelRatio || 1, 1.5);
      this.cv.width = innerWidth * this.dpr; this.cv.height = innerHeight * this.dpr;
      this.cv.style.width = innerWidth + 'px'; this.cv.style.height = innerHeight + 'px';
      this._sd = false; this.make();
    };
    addEventListener('resize', rs); rs(); this.onTheme();
    const loop = t => { this.draw(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  },
  onTheme() {
    if (!this.cv) return;
    const cs = getComputedStyle(document.body);
    this.starOp = parseFloat(cs.getPropertyValue('--star-op')) || 0;
    this.glow = (cs.getPropertyValue('--glow') || '130,215,255').trim();
    this._sd = false;
  },
  make() {
    const n = Math.min(190, Math.floor(innerWidth * innerHeight / 10000));
    this.stars = Array.from({ length: n }, () => ({
      x: Math.random() * this.cv.width, y: Math.random() * this.cv.height * 0.92,
      r: (Math.random() * 1.3 + 0.4) * this.dpr,
      ph: Math.random() * 6.28, sp: Math.random() * 0.9 + 0.3,
      dx: (Math.random() * 0.05 + 0.01) * this.dpr
    }));
  },
  draw(t) {
    if (!this.cv) return;
    if (this.perf && this._sd) return;
    this._sd = true;
    const { ctx, cv } = this, w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    let g = ctx.createRadialGradient(w * .82, h * .12, 0, w * .82, h * .12, Math.max(w, h) * .55);
    g.addColorStop(0, `rgba(${this.glow},0.14)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    g = ctx.createRadialGradient(w * .15, h * .9, 0, w * .15, h * .9, Math.max(w, h) * .5);
    g.addColorStop(0, `rgba(${this.glow},0.07)`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (this.starOp > 0.02) {
      ctx.fillStyle = '#fff';
      for (const s of this.stars) {
        const tw = this.reduced ? 0.75 : 0.55 + 0.45 * Math.sin(t / 1000 * s.sp + s.ph);
        ctx.globalAlpha = this.starOp * tw;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        s.x -= s.dx; if (s.x < -2) s.x = w + 2;
      }
      ctx.globalAlpha = 1;
      if (!this.reduced && this.starOp > 0.4) {
        if (!this._next) this._next = t + 6000 + Math.random() * 9000;
        if (t > this._next) {
          this.meteors.push({ x: w * (0.3 + Math.random() * 0.6), y: h * 0.05,
            vx: -(4 + Math.random() * 4) * this.dpr, vy: (2.5 + Math.random() * 2) * this.dpr, life: 1 });
          this._next = t + 7000 + Math.random() * 10000;
        }
        for (const m of this.meteors) {
          m.x += m.vx * 2; m.y += m.vy * 2; m.life -= 0.016;
          const gr = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
          gr.addColorStop(0, `rgba(255,255,255,${0.8 * Math.max(m.life, 0) * this.starOp})`);
          gr.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = gr; ctx.lineWidth = 1.6 * this.dpr;
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
        }
        this.meteors = this.meteors.filter(m => m.life > 0);
      }
    }
  }
};

/* ---------- ساعت ---------- */
let lastPeriod = -1;
function periodOf(h) { return h >= 5 && h < 11 ? 0 : h < 15 ? 1 : h < 19 ? 2 : 3; }
function renderGreeting(p) {
  const list = GREETINGS[p].ph;
  const phrase = list[(dayOfYear() + p) % list.length];
  $('greeting').innerHTML = `${phrase}، <b>${esc(state.settings.name) || 'دوست من'}</b> ${GREETINGS[p].emoji}`;
}
function setupClock() {
  const main = $('clock-main'), sec = $('clock-sec'), dateEl = $('clock-date');
  function tick() {
    const now = new Date();
    if (state.settings.clockFormat === '12') {
      const h12 = now.getHours() % 12 || 12;
      main.textContent = faDigits(`${pad2(h12)}:${pad2(now.getMinutes())}`) + (now.getHours() < 12 ? ' ق.ظ' : ' ب.ظ');
    } else {
      main.textContent = faDigits(`${pad2(now.getHours())}:${pad2(now.getMinutes())}`);
    }
    sec.textContent = faDigits(pad2(now.getSeconds()));
    sec.classList.remove('tick'); void sec.offsetWidth; sec.classList.add('tick');
    let jalali;
    try { jalali = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(now); }
    catch (e) { jalali = now.toLocaleDateString('fa-IR'); }
    const greg = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(now);
    let hijri = '';
    try { hijri = new Intl.DateTimeFormat('fa-IR-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now); } catch (e) {}
    dateEl.innerHTML = `<span>${jalali}</span><span class="sep">•</span><span>${greg}</span>` +
      (hijri ? `<span class="sep">•</span><span>${hijri}</span>` : '');
    const p = periodOf(now.getHours());
    if (p !== lastPeriod) { lastPeriod = p; renderGreeting(p); }
  }
  tick(); setInterval(tick, 1000);
}

/* ---------- آب‌وهوا ---------- */
function getPosition() {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej();
    const to = setTimeout(() => rej(), 6000);
    navigator.geolocation.getCurrentPosition(p => { clearTimeout(to); res(p); }, () => { clearTimeout(to); rej(); }, { timeout: 5500 });
  });
}
async function loadWeather(force) {
  try {
    const cached = await Store.get('weatherCache', null);
    const loc = state.settings.weatherLoc;
    const cacheKey = loc ? loc.c : 'auto';
    if (!force && cached && cached.key === cacheKey && Date.now() - cached.t < 30 * 60 * 1000) {
      renderWeather(cached.data, cached.city); return;
    }
    let lat, lon, city;
    if (loc) { lat = loc.lat; lon = loc.lon; city = loc.c; }
    else {
      lat = 35.6892; lon = 51.389; city = 'تهران';
      try { const p = await getPosition(); lat = p.coords.latitude; lon = p.coords.longitude; city = 'موقعیت من'; } catch (e) {}
    }
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=5`);
    if (!r.ok) throw new Error('weather ' + r.status);
    const data = await r.json();
    if (!data.current || !data.daily || !Array.isArray(data.daily.time) || data.daily.time.length < 5 ||
        !Array.isArray(data.daily.temperature_2m_max) || !Array.isArray(data.daily.temperature_2m_min))
      throw new Error('weather shape');
    await Store.set('weatherCache', { t: Date.now(), data, city, key: cacheKey });
    renderWeather(data, city);
  } catch (e) {
    $('weather-chip').innerHTML = '🌡️ <span>آفلاین</span>';
    if (force) toast('دریافت آب‌وهوا ممکن نشد', '⚠️');
  }
}
function renderWeather(d, city) {
  const c = d.current, info = WMO[c.weather_code] || ['—', '🌡️', '🌡️'];
  const icon = c.is_day ? info[1] : info[2];
  const temp = Math.round(c.temperature_2m);
  $('w-icon').textContent = icon;
  $('w-temp').innerHTML = `${faDigits(temp)}<small>°</small>`;
  $('w-label').textContent = info[0];
  $('w-feel').textContent = feelText(temp);
  $('w-hi').textContent = faDigits(Math.round(d.daily.temperature_2m_max[0])) + '°';
  $('w-lo').textContent = faDigits(Math.round(d.daily.temperature_2m_min[0])) + '°';
  $('w-city-name').textContent = '📍 ' + city + ' · امروز';
  $('weather-chip').innerHTML = `${icon} <b>${faDigits(temp)}°</b> <span class="chip-city">${esc(city)}</span>`;
  const fc = $('fc-list'); fc.innerHTML = '';
  for (let i = 1; i <= 4; i++) {
    const day = new Date(d.daily.time[i]);
    const fi = WMO[d.daily.weather_code[i]] || ['—', '🌡️', '🌡️'];
    const el = document.createElement('div');
    el.className = 'fc-item';
    el.innerHTML = `<div class="fc-day">${new Intl.DateTimeFormat('fa-IR', { weekday: 'short' }).format(day)}</div>
      <div class="fc-ico">${fi[1]}</div>
      <div class="fc-hl"><b>${faDigits(Math.round(d.daily.temperature_2m_max[i]))}°</b> / ${faDigits(Math.round(d.daily.temperature_2m_min[i]))}°</div>`;
    fc.appendChild(el);
  }
}

/* ---------- جستجو ---------- */
function setupSearch() {
  const btn = $('engine-btn'), icon = $('engine-icon'), nameEl = $('engine-name'),
        menu = $('engine-menu'), input = $('search-input'), go = $('search-go');
  const refresh = () => {
    const e = SEARCH_ENGINES[state.settings.defaultEngine] || SEARCH_ENGINES.google;
    icon.src = e.icon; icon.alt = e.name;
    nameEl.textContent = e.name;
    btn.title = 'موتور جستجو: ' + e.name + ' — برای تغییر کلیک کنید';
  };
  const closeMenu = () => { menu.classList.add('hidden'); btn.classList.remove('open'); };
  const build = () => {
    menu.innerHTML = '';
    for (const [key, e] of Object.entries(SEARCH_ENGINES)) {
      const it = document.createElement('div');
      it.className = 'engine-menu-item' + (key === state.settings.defaultEngine ? ' active' : '');
      it.innerHTML = `<img src="${e.icon}" alt=""><span>${e.name}</span>`;
      it.addEventListener('click', async () => {
        state.settings.defaultEngine = key;
        await Store.set('settings', state.settings);
        refresh(); build(); closeMenu();
        const sel = $('st-engine'); if (sel) sel.value = key;
        toast('موتور جستجو شد: ' + e.name, '🔍');
      });
      menu.appendChild(it);
    }
  };
  refresh(); build();
  const renderRecent = async () => {
    const box = $('recent-searches'); if (!box) return;
    const recent = await Store.get('recentSearches', []);
    const list = Array.isArray(recent) ? recent.filter(x => typeof x === 'string' && x) : [];
    box.innerHTML = '';
    box.style.display = list.length ? '' : 'none';
    list.forEach(q => {
      const c = document.createElement('button');
      c.className = 'recent-chip'; c.textContent = '🕘 ' + q; c.title = q;
      c.addEventListener('click', () => { input.value = q; doSearch(); });
      box.appendChild(c);
    });
    if (list.length) {
      const clr = document.createElement('button');
      clr.className = 'recent-chip recent-clear'; clr.textContent = '✕ پاک‌کردن';
      clr.addEventListener('click', async () => { await Store.set('recentSearches', []); renderRecent(); });
      box.appendChild(clr);
    }
  };
  renderRecent();
  btn.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.toggle('hidden');
    btn.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (e.target.closest('#engine-btn') || e.target.closest('#engine-menu')) return;
    closeMenu();
  });
  const doSearch = async () => {
    const q = input.value.trim(); if (!q) return;
    const e = SEARCH_ENGINES[state.settings.defaultEngine] || SEARCH_ENGINES.google;
    const recent = (await Store.get('recentSearches', []));
    const list = [q, ...(Array.isArray(recent) ? recent : []).filter(x => x !== q)].slice(0, 8);
    await Store.set('recentSearches', list);
    if (e.copy) {
      try { await navigator.clipboard.writeText(q); } catch (err) {}
      toast('متن کپی شد — در صفحهٔ بازشده Paste کنید (Ctrl+V)', '📋');
      setTimeout(() => openHere(e.url(q)), 350);
    } else {
      openHere(e.url(q));
    }
  };
  go.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  if (state.settings.autofocus !== false) setTimeout(() => { if (!document.querySelector('#modal-overlay.show')) input.focus(); }, 60);
}

/* ---------- دستیارها ---------- */
function renderAi() {
  const list = $('ai-list'); list.innerHTML = '';
  if (!state.aiApps.length) list.innerHTML = `<div class="empty">هیچ دستیاری نیست ➕</div>`;
  state.aiApps.forEach((app, i) => {
    const li = document.createElement('li');
    li.className = 'ai-item'; li.draggable = true; li.dataset.id = app.id;
    li.style.animationDelay = (i * 30) + 'ms';
    li.innerHTML = `<img src="${escAttr(app.icon || '')}" alt=""><span>${esc(app.name)}</span><span class="remove-x" title="حذف">✕</span>`;
    const img = li.querySelector('img');
    img.addEventListener('error', () => { img.style.display = 'none'; });
    li.addEventListener('click', e => {
      if (e.target.classList.contains('remove-x')) return;
      if (e.ctrlKey || e.metaKey) window.open(app.url, '_blank'); else openHere(app.url);
    });
    li.querySelector('.remove-x').addEventListener('click', async e => {
      e.stopPropagation();
      state.aiApps = state.aiApps.filter(a => a.id !== app.id);
      await Store.set('aiApps', state.aiApps); renderAi(); toast('حذف شد', '🗑️');
    });
    li.addEventListener('dragstart', () => li.classList.add('dragging'));
    li.addEventListener('dragend', async () => {
      li.classList.remove('dragging');
      const order = [...list.querySelectorAll('.ai-item')].map(el => el.dataset.id);
      state.aiApps.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      await Store.set('aiApps', state.aiApps);
    });
    list.appendChild(li);
  });
  if (list.dataset.bound) return;
  list.dataset.bound = '1';
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const dr = list.querySelector('.dragging'); if (!dr) return;
    const items = [...list.querySelectorAll('.ai-item:not(.dragging)')];
    const after = items.reduce((cl, ch) => {
      const b = ch.getBoundingClientRect(); const off = e.clientY - b.top - b.height / 2;
      return (off < 0 && off > cl.offset) ? { offset: off, element: ch } : cl;
    }, { offset: -Infinity }).element;
    if (after == null) list.appendChild(dr); else list.insertBefore(dr, after);
  });
  document.querySelector('.ai-add').addEventListener('click', openAddAiModal);
}
function openAddAiModal() {
  openModal(`
    <div class="modal-head"><h2>افزودن دستیار هوشمند</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
    <div class="form-row"><label>نام</label><input id="m-name" placeholder="مثلاً Mistral"></div>
    <div class="form-row"><label>آدرس سایت</label><input id="m-url" dir="ltr" placeholder="https://..."></div>
    <div class="form-actions"><button class="primary-btn" id="m-save">افزودن</button></div>`, () => {
    $('m-name').focus();
    const save = async () => {
      const name = $('m-name').value.trim(); let url = $('m-url').value.trim();
      if (!name || !url) return toast('نام و آدرس را کامل کنید', '⚠️');
      if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
      url = safeUrl(url);
      if (!url) return toast('آدرس معتبر نیست', '⚠️');
      state.aiApps.push({ id: uid(), name, url, icon: faviconFor(url) });
      await Store.set('aiApps', state.aiApps); renderAi(); closeModal(); toast('دستیار اضافه شد');
    };
    $('m-save').addEventListener('click', save);
    [$('m-name'), $('m-url')].forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter') save(); }));
  });
}

/* ---------- لینک‌ها ---------- */
function findFolder(path) {
  let n = state.linksRoot;
  for (let i = 1; i < path.length; i++)
    n = (n.children || []).find(c => c.id === path[i] && c.type === 'folder') || state.linksRoot;
  return n;
}
function renderCrumb() {
  const bc = $('breadcrumb'); bc.innerHTML = '';
  const names = [{ name: '🏠 خانه' }];
  let cur = state.linksRoot;
  for (let i = 1; i < state.path.length; i++) {
    cur = (cur.children || []).find(c => c.id === state.path[i]);
    if (cur) names.push({ name: cur.name });
  }
  names.forEach((c, idx) => {
    const s = document.createElement('span');
    s.className = 'crumb' + (idx === names.length - 1 ? ' current' : '');
    s.textContent = c.name;
    if (idx < names.length - 1) s.addEventListener('click', () => { state.path = state.path.slice(0, idx + 1); renderLinks(); });
    bc.appendChild(s);
    if (idx < names.length - 1) {
      const sep = document.createElement('span'); sep.className = 'crumb-sep'; sep.textContent = '/'; bc.appendChild(sep);
    }
  });
}
function renderLinks() {
  renderCrumb();
  const grid = $('links-grid'); grid.innerHTML = '';
  const folder = findFolder(state.path);
  const kids = folder.children || [];
  if (!kids.length) grid.innerHTML = `<div class="empty">✨ اینجا خالی است — با کارت «+ افزودن» لینک یا پوشه بسازید</div>`;
  kids.forEach((item, i) => {
    const t = document.createElement('div');
    t.className = 'tile' + (item.type === 'folder' ? ' folder' : '');
    t.draggable = true; t.dataset.id = item.id;
    t.style.animationDelay = (i * 25) + 'ms';
    const iconHtml = item.type === 'folder' ? '📁'
      : (item.icon ? `<img src="${escAttr(item.icon)}" alt="">` : '🔗');
    t.innerHTML = `
      <span class="tile-acts"><span class="t-act t-edit" title="ویرایش">✎</span><span class="t-act t-del" title="حذف">✕</span></span>
      <span class="tile-icon">${iconHtml}</span>
      <span class="tile-label">${esc(item.name)}</span>`;
    const timg = t.querySelector('.tile-icon img');
    if (timg) timg.addEventListener('error', () => { timg.replaceWith(document.createTextNode('🔗')); });
    t.addEventListener('click', e => {
      if (e.target.closest('.t-act')) return;
      if (item.type === 'folder') { state.path.push(item.id); renderLinks(); }
      else if (e.ctrlKey || e.metaKey) window.open(item.url, '_blank');
      else openHere(item.url);
    });
    t.querySelector('.t-del').addEventListener('click', async e => {
      e.stopPropagation();
      folder.children = folder.children.filter(c => c.id !== item.id);
      await Store.set('linksRoot', state.linksRoot); renderLinks(); toast('حذف شد', '🗑️');
    });
    t.querySelector('.t-edit').addEventListener('click', e => {
      e.stopPropagation();
      item.type === 'folder' ? openFolderModal(folder, item) : openLinkModal(folder, item);
    });
    t.addEventListener('dragstart', () => t.classList.add('dragging'));
    t.addEventListener('dragend', async () => {
      t.classList.remove('dragging');
      const order = [...grid.querySelectorAll('.tile:not(.tile-add)')].map(el => el.dataset.id).filter(Boolean);
      folder.children.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      await Store.set('linksRoot', state.linksRoot);
    });
    grid.appendChild(t);
  });
  const addTile = document.createElement('div');
  addTile.className = 'tile tile-add';
  addTile.title = 'افزودن لینک یا پوشه';
  addTile.innerHTML = `<span class="tile-icon">+</span><span class="tile-label">افزودن</span>`;
  addTile.addEventListener('click', openAddChoiceModal);
  grid.appendChild(addTile);

  if (!grid.dataset.bound) {
    grid.dataset.bound = '1';
    grid.addEventListener('dragover', e => {
      e.preventDefault();
      const dr = grid.querySelector('.tile.dragging'); if (!dr) return;
      placeTile(grid, dr, e);
    });
  }
}
function placeTile(grid, dragging, e) {
  const tiles = [...grid.querySelectorAll('.tile:not(.dragging):not(.tile-add)')];
  if (!tiles.length) { grid.insertBefore(dragging, grid.querySelector('.tile-add')); return; }
  let best = null, bd = Infinity;
  for (const t of tiles) {
    const r = t.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const d = (e.clientX - cx) ** 2 + (e.clientY - cy) ** 2;
    if (d < bd) { bd = d; best = { t, cx, cy, h: r.height }; }
  }
  const sameRow = Math.abs(e.clientY - best.cy) < best.h / 2;
  const after = sameRow ? (e.clientX < best.cx) : (e.clientY > best.cy);
  if (after) best.t.after(dragging); else best.t.before(dragging);
}
function openAddChoiceModal() {
  const folder = findFolder(state.path);
  openModal(`
    <div class="modal-head"><h2>افزودن…</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
    <div class="choice-grid">
      <button class="choice-btn" id="ch-link"><span class="ch-ico">🔗</span> لینک</button>
      <button class="choice-btn" id="ch-folder"><span class="ch-ico">📁</span> پوشه</button>
    </div>`, () => {
    $('ch-link').addEventListener('click', () => { closeModal(); openLinkModal(folder); });
    $('ch-folder').addEventListener('click', () => { closeModal(); openFolderModal(folder); });
  });
}
function openLinkModal(folder, item) {
  openModal(`
    <div class="modal-head"><h2>${item ? 'ویرایش لینک' : 'لینک جدید'}</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
    <div class="form-row"><label>عنوان (خالی = نام دامنه)</label><input id="m-name" value="${item ? escAttr(item.name) : ''}" placeholder="مثلاً aparat"></div>
    <div class="form-row"><label>آدرس</label><input id="m-url" dir="ltr" value="${item ? escAttr(item.url) : ''}" placeholder="https://www.aparat.com/"></div>
    <div class="form-actions"><button class="primary-btn" id="m-save">${item ? 'ذخیره' : 'افزودن'}</button></div>`, () => {
    $('m-url').focus();
    const save = async () => {
      let url = $('m-url').value.trim();
      if (!url) return toast('آدرس را کامل کنید', '⚠️');
      if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
      url = safeUrl(url);
      if (!url) return toast('آدرس معتبر نیست', '⚠️');
      const name = $('m-name').value.trim() || domainName(url) || 'لینک';
      if (item) { item.name = name; item.url = url; item.icon = faviconFor(url); }
      else (folder.children || (folder.children = [])).push({ id: uid(), type: 'link', name, url, icon: faviconFor(url) });
      await Store.set('linksRoot', state.linksRoot); renderLinks(); closeModal(); toast('ذخیره شد');
    };
    $('m-save').addEventListener('click', save);
    [$('m-name'), $('m-url')].forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter') save(); }));
  });
}
function openFolderModal(folder, item) {
  openModal(`
    <div class="modal-head"><h2>${item ? 'تغییر نام پوشه' : 'پوشه جدید'}</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
    <div class="form-row"><label>نام پوشه</label><input id="m-fname" value="${item ? escAttr(item.name) : ''}" placeholder="مثلاً پروژه‌ها"></div>
    <div class="form-actions"><button class="primary-btn" id="m-save">${item ? 'ذخیره' : 'ایجاد'}</button></div>`, () => {
    $('m-fname').focus();
    const save = async () => {
      const name = $('m-fname').value.trim();
      if (!name) return toast('نام پوشه را بنویسید', '⚠️');
      if (item) item.name = name;
      else (folder.children || (folder.children = [])).push({ id: uid(), type: 'folder', name, children: [] });
      await Store.set('linksRoot', state.linksRoot); renderLinks(); closeModal(); toast('ذخیره شد');
    };
    $('m-save').addEventListener('click', save);
    $('m-fname').addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
  });
}
function openModal(html, after) {
  $('generic-modal').innerHTML = html;
  $('modal-overlay').classList.add('show');
  const c = $('m-close'); if (c) c.addEventListener('click', closeModal);
  if (after) after();
}
function closeModal() { $('modal-overlay').classList.remove('show'); }

/* ---------- یادداشت ---------- */
function setupNotes() {
  const ta = $('quick-notes'), tag = $('notes-saved');
  ta.value = state.notes;
  let to = null;
  ta.addEventListener('input', () => {
    state.notes = ta.value;
    clearTimeout(to);
    to = setTimeout(async () => {
      await Store.set('notes', state.notes);
      tag.classList.add('show');
      setTimeout(() => tag.classList.remove('show'), 900);
    }, 400);
  });
}

/* ---------- کارها ---------- */
function setupTodos() {
  renderTodos();
  $('todo-add').addEventListener('click', addTodo);
  $('todo-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });
  $('todo-clear').addEventListener('click', async () => {
    state.todos = state.todos.filter(t => !t.done);
    await Store.set('todos', state.todos); renderTodos();
  });
}
async function addTodo() {
  const inp = $('todo-input'); const v = inp.value.trim();
  if (!v) return;
  state.todos.push({ id: uid(), text: v, done: false });
  inp.value = '';
  await Store.set('todos', state.todos); renderTodos();
}
function renderTodos() {
  const list = $('todo-list'); list.innerHTML = '';
  if (!state.todos.length) list.innerHTML = `<div class="empty" style="padding:12px 0">لیست کارها خالی است ✍️</div>`;
  state.todos.forEach(t => {
    const el = document.createElement('div');
    el.className = 'todo-item' + (t.done ? ' done' : '');
    el.innerHTML = `<label class="t-check"><input type="checkbox" ${t.done ? 'checked' : ''}><span class="box">✓</span></label>
      <span class="todo-text">${esc(t.text)}</span><span class="todo-del">✕</span>`;
    el.querySelector('input').addEventListener('change', async e => {
      t.done = e.target.checked; await Store.set('todos', state.todos); renderTodos();
    });
    el.querySelector('.todo-text').title = 'برای ویرایش دوبار کلیک کنید';
    el.querySelector('.todo-text').addEventListener('dblclick', async () => {
      const v = prompt('ویرایش کار:', t.text);
      if (v && v.trim()) { t.text = v.trim(); await Store.set('todos', state.todos); renderTodos(); }
    });
    el.querySelector('.todo-del').addEventListener('click', async () => {
      state.todos = state.todos.filter(x => x.id !== t.id);
      await Store.set('todos', state.todos); renderTodos();
    });
    list.appendChild(el);
  });
  const done = state.todos.filter(t => t.done).length;
  $('todo-count').textContent = state.todos.length ? faDigits(`${done} از ${state.todos.length}`) + ' انجام شد' : '—';
}

/* ---------- تایمر ---------- */
const Focus = {
  mode: 'focus', dur: { focus: 25 * 60, short: 5 * 60, long: 15 * 60 },
  rem: 25 * 60, tot: 25 * 60, iv: null, C: 2 * Math.PI * 52,
  setup() {
    $('fm-focus').addEventListener('click', () => this.setMode('focus'));
    $('fm-short').addEventListener('click', () => this.setMode('short'));
    $('fm-long').addEventListener('click', () => this.setMode('long'));
    $('focus-start').addEventListener('click', () => this.toggle());
    $('focus-reset').addEventListener('click', () => { this.stop(); this.rem = this.tot; $('focus-start').textContent = 'شروع'; this.render(); });
    this.render();
  },
  setMode(m) {
    this.mode = m; this.stop(); this.tot = this.dur[m]; this.rem = this.tot;
    ['focus', 'short', 'long'].forEach(k => $('fm-' + k).classList.toggle('active', k === m));
    $('focus-start').textContent = 'شروع'; this.render();
  },
  toggle() {
    if (this.iv) { this.stop(); $('focus-start').textContent = 'ادامه'; }
    else { this.endAt = Date.now() + this.rem * 1000; this.iv = setInterval(() => this.step(), 250); $('focus-start').textContent = 'توقف'; }
  },
  stop() { clearInterval(this.iv); this.iv = null; document.title = 'نئوتَب دیجی‌جو — داشبورد شیشه‌ای'; },
  step() {
    this.rem = Math.max(0, Math.round((this.endAt - Date.now()) / 1000));
    if (this.rem <= 0) {
      this.rem = 0; this.render(); this.stop();
      document.title = 'نئوتَب دیجی‌جو — داشبورد شیشه‌ای';
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        [880, 1174].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = f; o.type = 'sine';
          g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.22);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.35);
          o.connect(g).connect(ctx.destination);
          o.start(ctx.currentTime + i * 0.22); o.stop(ctx.currentTime + i * 0.22 + 0.4);
        });
      } catch (e) {}
      toast(this.mode === 'focus' ? 'تایمر تمرکز تمام شد — استراحت کن ☕' : 'استراحت تمام شد — بریم سر کار 🚀', '⏰');
      this.setMode(this.mode === 'focus' ? 'short' : 'focus');
      return;
    }
    this.render();
  },
  render() {
    $('focus-time').textContent = faDigits(`${pad2(Math.floor(this.rem / 60))}:${pad2(this.rem % 60)}`);
    if (this.iv) document.title = '⏰ ' + faDigits(`${pad2(Math.floor(this.rem / 60))}:${pad2(this.rem % 60)}`) + ' — نئوتَب دیجی‌جو';
    const ring = $('ring-fg');
    ring.style.strokeDasharray = this.C;
    ring.style.strokeDashoffset = this.C * (1 - this.rem / this.tot);
    ring.style.stroke = this.mode === 'focus' ? 'var(--accent)' : 'var(--accent-2)';
  }
};
function setupFocus() { Focus.setup(); }

/* ---------- شعر ---------- */
let quoteIdx = 0;
function setupQuote() {
  quoteIdx = dayOfYear() % QUOTES.length;
  showQuote();
  $('quote-shuffle').addEventListener('click', () => {
    let n; do { n = Math.floor(Math.random() * QUOTES.length); } while (n === quoteIdx && QUOTES.length > 1);
    quoteIdx = n; showQuote();
  });
}
function showQuote() {
  const q = QUOTES[quoteIdx], line = $('quote-line');
  line.classList.add('fade');
  setTimeout(() => {
    $('quote-text').textContent = q.t;
    $('quote-author').textContent = '— ' + q.a;
    line.classList.remove('fade');
  }, 220);
}

/* ---------- تقویم ---------- */
const Cal = {
  cursor: new Date(),
  num: s => +toEn(s),
  parts(d) {
    const fmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' });
    const p = {};
    fmt.formatToParts(d).forEach(x => { if (x.type !== 'literal') p[x.type] = Cal.num(x.value); });
    return p;
  },
  firstOfMonth(d) {
    const p = this.parts(d);
    const fd = new Date(d); fd.setHours(12, 0, 0, 0);
    fd.setDate(fd.getDate() - (p.day - 1));
    return fd;
  },
  daysInMonth(d) {
    const p = this.parts(d);
    if (p.month <= 6) return 31;
    if (p.month <= 11) return 30;
    const fd = this.firstOfMonth(d);
    const test = new Date(fd); test.setDate(test.getDate() + 29);
    return this.parts(test).month === 12 ? 30 : 29;
  },
  render() {
    const first = this.firstOfMonth(this.cursor);
    const dim = this.daysInMonth(this.cursor);
    const startCol = (first.getDay() + 1) % 7;
    const tp = this.parts(new Date()), cp = this.parts(first);
    $('cal-caption').textContent = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', year: 'numeric' }).format(first);
    const grid = $('cal-grid'); grid.innerHTML = '';
    ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].forEach(w => {
      const c = document.createElement('div'); c.className = 'cal-wd'; c.textContent = w; grid.appendChild(c);
    });
    for (let i = 0; i < startCol; i++) {
      const b = document.createElement('div'); b.className = 'cal-day blank'; grid.appendChild(b);
    }
    for (let d = 1; d <= dim; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day';
      if ((startCol + d - 1) % 7 === 6) cell.classList.add('friday');
      if (d === tp.day && cp.month === tp.month && cp.year === tp.year) cell.classList.add('today');
      cell.textContent = faDigits(d);
      cell.addEventListener('click', () => {
        const dt = new Date(first); dt.setDate(dt.getDate() + d - 1);
        $('cal-info').textContent = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dt);
      });
      grid.appendChild(cell);
    }
    $('cal-info').textContent = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  },
  prev() { this.cursor = new Date(this.firstOfMonth(this.cursor).getTime() - 2 * 864e5); this.render(); },
  next() {
    const f = this.firstOfMonth(this.cursor);
    const n = new Date(f); n.setDate(n.getDate() + this.daysInMonth(this.cursor) + 1);
    this.cursor = n; this.render();
  }
};
function setupCalendar() {
  $('cal-prev').addEventListener('click', () => Cal.prev());
  $('cal-next').addEventListener('click', () => Cal.next());
  Cal.render();
}

/* ---------- ساعت جهانی ---------- */
let wcRefs = [];
function setupWorldClock() {
  const list = $('wc-list');
  WORLD_CITIES.forEach(c => {
    const row = document.createElement('div'); row.className = 'wc-row';
    row.innerHTML = `
      <span class="wc-info">
        <span class="wc-city">${c.name}</span>
        <span class="wc-sub">${c.country}<span class="wc-day"></span></span>
      </span>
      <span class="wc-time"></span>`;
    list.appendChild(row);
    wcRefs.push({ tz: c.tz, time: row.querySelector('.wc-time'), day: row.querySelector('.wc-day') });
  });
  const tick = () => {
    const now = new Date();
    wcRefs.forEach(r => {
      r.time.textContent = faDigits(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: r.tz }).format(now));
      r.day.textContent = ' · ' + new Intl.DateTimeFormat('fa-IR', { weekday: 'long', timeZone: r.tz }).format(now);
    });
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- ماشین‌حساب ---------- */
function setupCalc() {
  const disp = $('calc-display');
  let expr = '';
  const show = () => disp.textContent = expr ? faDigits(expr) : '۰';
  const MAP = { '×': '*', '÷': '/', '−': '-' };
  const isOpen = s => (s.match(/\(/g) || []).length > (s.match(/\)/g) || []).length;
  const lastIsOp = s => /[+\-*/.]$/.test(s);
  /* تجزیه‌گر امن عبارت — بدون eval/Function (در افزونه با CSP ممنوع است) */
  const safeEval = s => {
    s = s.replace(/%/g, '/100');
    while (isOpen(s)) s += ')';
    s = s.replace(/[+\-*/.]+$/, '');
    if (!s || !/^[\d+\-*/.() ]+$/.test(s)) return null;
    let i = 0;
    const peek = () => s[i];
    function parseExpr() {
      let v = parseTerm();
      while (peek() === '+' || peek() === '-') { const op = s[i++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; }
      return v;
    }
    function parseTerm() {
      let v = parseFactor();
      while (peek() === '*' || peek() === '/') { const op = s[i++]; const r = parseFactor(); v = op === '*' ? v * r : v / r; }
      return v;
    }
    function parseFactor() {
      if (peek() === '-') { i++; return -parseFactor(); }
      if (peek() === '+') { i++; return parseFactor(); }
      if (peek() === '(') { i++; const v = parseExpr(); if (peek() === ')') i++; return v; }
      let num = '';
      while (i < s.length && /[\d.]/.test(s[i])) num += s[i++];
      if (!num || (num.match(/\./g) || []).length > 1) throw new Error('bad');
      return parseFloat(num);
    }
    try {
      const r = parseExpr();
      if (i < s.length) return null;
      return (typeof r === 'number' && isFinite(r)) ? +r.toFixed(10) : null;
    } catch (e) { return null; }
  };
  document.querySelectorAll('.calc-key').forEach(k => {
    k.addEventListener('click', () => {
      const v = k.dataset.v;
      if (v === 'C') { expr = ''; }
      else if (v === 'back') { expr = expr.slice(0, -1); }
      else if (v === '=') {
        const r = safeEval(expr);
        expr = (r === null) ? '' : String(r);
      }
      else {
        const op = MAP[v] || v;
        if ('+-*/'.includes(op)) {
          if (expr === '' && op !== '-') return;
          if (lastIsOp(expr)) expr = expr.slice(0, -1);
          expr += op;
        } else if (v === '.') {
          const parts = expr.split(/[+\-*/()]/);
          if (parts[parts.length - 1].includes('.')) return;
          if (parts[parts.length - 1] === '') expr += '0';
          expr += '.';
        } else {
          expr += v;
        }
      }
      show();
    });
  });
  document.addEventListener('keydown', e => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (document.querySelector('#modal-overlay.show') || document.body.classList.contains('settings-open')) return;
    if (!$('calc-card') || $('calc-card').style.display === 'none') return;
    /* Enter/فاصله روی دکمهٔ فوکوس‌شده کلیک بومی خودش را دارد؛ دوباره نزن */
    if ((e.key === 'Enter' || e.key === ' ') && tag === 'BUTTON') return;
    const map = { Enter: '=', '=': '=', Backspace: 'back', Escape: 'C', '*': '×', '-': '−', '+': '+', '%': '%', '.': '.', '(': '(', ')': ')' };
    const v = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
    if (!v) return;
    const btn = document.querySelector(`.calc-key[data-v="${v}"]`);
    if (btn) { e.preventDefault(); btn.click(); }
  });
  show();
}

/* ---------- کرونومتر ---------- */
const SW = {
  t0: 0, acc: 0, run: false, iv: null, laps: [],
  fmt(ms) { const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, cs = Math.floor(ms / 10) % 100; return `${pad2(m)}:${pad2(s)}.${pad2(cs)}`; },
  elapsed() { return this.acc + (this.run ? performance.now() - this.t0 : 0); },
  render() { $('sw-time').textContent = faDigits(this.fmt(this.elapsed())); },
  renderLaps() {
    $('sw-laps').innerHTML = this.laps.slice(-5).reverse().map((l, i) =>
      `<div class="sw-lap"><span>دور ${faDigits(this.laps.length - i)}</span><span>${faDigits(this.fmt(l))}</span></div>`).join('');
  },
  setup() {
    $('sw-start').addEventListener('click', () => {
      if (this.run) {
        this.acc += performance.now() - this.t0; this.run = false; clearInterval(this.iv);
        $('sw-start').textContent = 'ادامه';
      } else {
        this.t0 = performance.now(); this.run = true;
        this.iv = setInterval(() => this.render(), 31);
        $('sw-start').textContent = 'توقف';
      }
    });
    $('sw-lap').addEventListener('click', () => { if (this.run) { this.laps.push(this.elapsed()); this.renderLaps(); } });
    $('sw-reset').addEventListener('click', () => {
      this.acc = 0; this.run = false; clearInterval(this.iv); this.laps = [];
      $('sw-start').textContent = 'شروع'; this.render(); this.renderLaps();
    });
    this.render();
  }
};
function setupStopwatch() { SW.setup(); }

/* ---------- تبدیل واحد ---------- */
function setupConverter() {
  const cat = $('cv-cat'), from = $('cv-from'), to = $('cv-to'), inp = $('cv-input'), out = $('cv-output');
  cat.innerHTML = Object.entries(UNITS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
  const fill = () => {
    const u = UNITS[cat.value].units;
    const opts = u.map(x => `<option value="${x[0]}">${x[1]}</option>`).join('');
    from.innerHTML = opts; to.innerHTML = opts;
    if (u.length > 1) to.selectedIndex = 1;
    calc();
  };
  const calc = () => {
    const v = parseFloat(toEn(inp.value).replace(/[٫,]/g, '.'));
    if (isNaN(v)) { out.textContent = '—'; return; }
    const c = cat.value; let r;
    if (c === 'temp') {
      const cel = from.value === 'c' ? v : from.value === 'f' ? (v - 32) * 5 / 9 : v - 273.15;
      r = to.value === 'c' ? cel : to.value === 'f' ? cel * 9 / 5 + 32 : cel + 273.15;
    } else {
      const u = UNITS[c].units;
      const ff = u.find(x => x[0] === from.value)[2], tf = u.find(x => x[0] === to.value)[2];
      r = v * ff / tf;
    }
    out.textContent = faDigits(String(+r.toPrecision(10)));
  };
  cat.addEventListener('change', fill);
  from.addEventListener('change', calc);
  to.addEventListener('change', calc);
  inp.addEventListener('input', calc);
  $('cv-swap').addEventListener('click', () => { const a = from.value; from.value = to.value; to.value = a; calc(); });
  fill();
}

/* ---------- سیستم ---------- */
function setupSystem() {
  $('sys-screen').textContent = faDigits(`${screen.width}×${screen.height}`);
  try { $('sys-tz').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { $('sys-tz').textContent = '—'; }
  const updNet = () => $('sys-net').innerHTML = navigator.onLine ? '<b class="ok">آنلاین ✓</b>' : '<b class="bad">آفلاین</b>';
  updNet(); addEventListener('online', updNet); addEventListener('offline', updNet);
  if (navigator.getBattery) {
    navigator.getBattery().then(b => {
      const upd = () => $('sys-battery').textContent = faDigits(Math.round(b.level * 100)) + '٪ ' + (b.charging ? '⚡' : '🔋');
      upd();
      b.addEventListener('levelchange', upd);
      b.addEventListener('chargingchange', upd);
    }).catch(() => $('sys-battery').textContent = '—');
  } else $('sys-battery').textContent = 'پشتیبانی نمی‌شود';
}

/* ---------- جمع‌شوندگی ---------- */
function setupCollapse() {
  document.querySelectorAll('.collapse-btn').forEach(btn => {
    const w = btn.dataset.w, panel = btn.closest('.panel');
    if (state.settings.collapsed[w]) panel.classList.add('collapsed');
    btn.addEventListener('click', async () => {
      panel.classList.toggle('collapsed');
      state.settings.collapsed[w] = panel.classList.contains('collapsed');
      await Store.set('settings', state.settings);
    });
  });
}

/* ---------- پس‌زمینه ---------- */
async function applyBgFile(f) {
  const isV = f.type.startsWith('video/'), isI = f.type.startsWith('image/');
  if (!isV && !isI) return toast('فقط عکس یا ویدیو', '⚠️');
  if (f.size > 15 * 1024 * 1024) return toast('حداکثر ۱۵ مگابایت', '⚠️');
  const rd = new FileReader();
  rd.onload = async () => {
    state.settings.bgType = isV ? 'video' : 'image';
    state.settings.bgData = rd.result;
    await Store.set('settings', state.settings);
    applySettings();
    toast('پس‌زمینه اعمال شد', '🖼️');
  };
  rd.readAsDataURL(f);
}

/* ---------- استان/شهر ---------- */
function setupWeatherLoc() {
  const ps = $('st-province'), cs = $('st-city');
  ps.innerHTML = `<option value="">خودکار (موقعیت مکانی)</option>` +
    Object.keys(IRAN_CITIES).map(p => `<option value="${p}">${p}</option>`).join('');
  const fillCities = (p, selected) => {
    const list = IRAN_CITIES[p] || [];
    cs.innerHTML = list.map(c => `<option value="${c[0]}">${c[0]}</option>`).join('');
    cs.disabled = !p;
    if (selected && list.some(c => c[0] === selected)) cs.value = selected;
  };
  const loc = state.settings.weatherLoc;
  if (loc) { ps.value = loc.p; fillCities(loc.p, loc.c); }
  else { ps.value = ''; fillCities(''); }
  ps.addEventListener('change', async () => {
    if (!ps.value) {
      state.settings.weatherLoc = null; fillCities('');
    } else {
      fillCities(ps.value);
      const first = IRAN_CITIES[ps.value][0];
      state.settings.weatherLoc = { p: ps.value, c: first[0], lat: first[1], lon: first[2] };
    }
    await Store.set('settings', state.settings);
    loadWeather(true);
  });
  cs.addEventListener('change', async () => {
    const p = ps.value; if (!p) return;
    const c = IRAN_CITIES[p].find(x => x[0] === cs.value);
    if (c) {
      state.settings.weatherLoc = { p, c: c[0], lat: c[1], lon: c[2] };
      await Store.set('settings', state.settings);
      loadWeather(true);
      toast('آب‌وهوای ' + c[0] + ' دریافت شد', '🌤️');
    }
  });
}

/* ---------- تنظیمات ---------- */
function setupSettings() {
  $('settings-btn').addEventListener('click', () => document.body.classList.add('settings-open'));
  $('close-settings').addEventListener('click', () => document.body.classList.remove('settings-open'));
  $('drawer-backdrop').addEventListener('click', () => document.body.classList.remove('settings-open'));

  setupWeatherLoc();

  $('bg-quick-btn').addEventListener('click', () => $('bg-quick-input').click());
  $('bg-quick-input').addEventListener('change', e => { if (e.target.files[0]) applyBgFile(e.target.files[0]); e.target.value = ''; });
  $('st-bg').addEventListener('change', e => { if (e.target.files[0]) applyBgFile(e.target.files[0]); e.target.value = ''; });
  $('st-bg-clear').addEventListener('click', async () => {
    state.settings.bgType = null; state.settings.bgData = null;
    await Store.set('settings', state.settings); applySettings(); toast('پس‌زمینه حذف شد');
  });

  const nm = $('st-name'); nm.value = state.settings.name;
  nm.addEventListener('input', async () => {
    state.settings.name = nm.value.trim();
    await Store.set('settings', state.settings);
    renderGreeting(periodOf(new Date().getHours()));
  });

  const th = $('st-theme'); th.value = state.settings.theme;
  th.addEventListener('change', async () => { state.settings.theme = th.value; await Store.set('settings', state.settings); applyTheme(); });

  const stStyle = $('st-style'); stStyle.value = state.settings.style || 'glass';
  stStyle.addEventListener('change', async () => {
    state.settings.style = stStyle.value;
    await Store.set('settings', state.settings); applyTheme();
    toast('سبک بصری تغییر کرد', '🎨');
  });

  const es = $('st-engine');
  es.innerHTML = Object.entries(SEARCH_ENGINES).map(([k, e]) => `<option value="${k}">${e.name}</option>`).join('');
  es.value = state.settings.defaultEngine;
  es.addEventListener('change', async () => {
    state.settings.defaultEngine = es.value;
    await Store.set('settings', state.settings);
    $('engine-icon').src = SEARCH_ENGINES[es.value].icon;
    $('engine-name').textContent = SEARCH_ENGINES[es.value].name;
  });

  const fs = $('st-font'); fs.value = state.settings.font;
  fs.addEventListener('change', async () => { state.settings.font = fs.value; await Store.set('settings', state.settings); applySettings(); });

  const br = $('st-blur'); br.value = state.settings.blur;
  $('st-blur-val').textContent = faDigits(state.settings.blur) + 'px';
  br.addEventListener('input', async () => {
    state.settings.blur = +br.value;
    $('st-blur-val').textContent = faDigits(br.value) + 'px';
    applySettings(); await Store.set('settings', state.settings);
  });
  const op = $('st-opacity'); op.value = state.settings.opacity;
  $('st-opacity-val').textContent = faDigits(state.settings.opacity) + '٪';
  op.addEventListener('input', async () => {
    state.settings.opacity = +op.value;
    $('st-opacity-val').textContent = faDigits(op.value) + '٪';
    applySettings(); await Store.set('settings', state.settings);
  });

  const ac = $('st-accent'); ac.value = state.settings.accent || '';
  ac.addEventListener('change', async () => { state.settings.accent = ac.value; await Store.set('settings', state.settings); applySettings(); });
  const cf = $('st-clock-format'); cf.value = state.settings.clockFormat || '24';
  cf.addEventListener('change', async () => { state.settings.clockFormat = cf.value; await Store.set('settings', state.settings); });
  const af = $('st-autofocus'); af.checked = state.settings.autofocus !== false;
  af.addEventListener('change', async () => { state.settings.autofocus = af.checked; await Store.set('settings', state.settings); });
  const apc = $('st-aparat-count'); apc.value = String(state.settings.aparatCount || 5);
  apc.addEventListener('change', async () => {
    state.settings.aparatCount = +apc.value;
    await Store.set('settings', state.settings);
    setupAparat(true);
  });

  const pf = $('perf-mode'); pf.checked = !!state.settings.perf;
  pf.addEventListener('change', async () => {
    state.settings.perf = pf.checked;
    await Store.set('settings', state.settings); applySettings();
    toast(pf.checked ? 'حالت سریع فعال شد ⚡' : 'حالت سریع غیرفعال شد');
  });

  const wmap = { ai:'w-ai', weather:'w-weather', focus:'w-focus', todo:'w-todo', calendar:'w-calendar',
    notes:'w-notes', quote:'w-quote', worldclock:'w-worldclock', calc:'w-calc',
    stopwatch:'w-stopwatch', converter:'w-converter', system:'w-system',
    seconds:'w-seconds', sideLeft:'w-side-left', sideRight:'w-side-right' };
  for (const k in wmap) {
    const cb = $(wmap[k]); cb.checked = state.settings.widgets[k];
    cb.addEventListener('change', async () => {
      state.settings.widgets[k] = cb.checked;
      await Store.set('settings', state.settings); applySettings();
    });
  }

  $('export-data').addEventListener('click', () => {
    const data = { aiApps: state.aiApps, linksRoot: state.linksRoot, settings: state.settings, notes: state.notes, todos: state.todos };
    const b = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = 'neotab-backup.json'; a.click();
    toast('پشتیبان دانلود شد', '📦');
  });
  $('import-data-btn').addEventListener('click', () => $('import-data').click());
  $('import-data').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = async () => {
      try {
        const d = JSON.parse(rd.result);
        const cleanTree = n => {
          if (!n || typeof n !== 'object') return null;
          if (n.type === 'link') { const u = safeUrl(n.url || ''); return u ? { id: uid(), type: 'link', name: String(n.name || 'لینک'), url: u, icon: faviconFor(u) } : null; }
          const kids = Array.isArray(n.children) ? n.children.map(cleanTree).filter(Boolean) : [];
          return { id: n.id === 'root' ? 'root' : uid(), type: 'folder', name: String(n.name || 'پوشه'), children: kids };
        };
        if (Array.isArray(d.aiApps)) state.aiApps = d.aiApps
          .map(a => { const u = a && safeUrl(a.url || ''); return u ? { id: uid(), name: String(a.name || 'دستیار'), url: u, icon: faviconFor(u) } : null; })
          .filter(Boolean);
        if (d.linksRoot) { const t = cleanTree(d.linksRoot); if (t) { t.id = 'root'; state.linksRoot = t; } }
        if (d.settings) {
          state.settings = Object.assign(state.settings, d.settings);
          state.settings.widgets = Object.assign({ ...DEFAULT_WIDGETS }, d.settings.widgets || {});
          state.settings.collapsed = d.settings.collapsed || {};
          if (d.settings.layout) state.settings.layout = d.settings.layout;
        }
        if (typeof d.notes === 'string') state.notes = d.notes;
        if (Array.isArray(d.todos)) state.todos = d.todos
          .filter(t => t && typeof t.text === 'string' && t.text.trim())
          .map(t => ({ id: uid(), text: t.text, done: !!t.done }));
        await Promise.all([
          Store.set('aiApps', state.aiApps), Store.set('linksRoot', state.linksRoot),
          Store.set('settings', state.settings), Store.set('notes', state.notes), Store.set('todos', state.todos)
        ]);
        location.reload();
      } catch (err) { toast('فایل نامعتبر است', '⚠️'); }
    };
    rd.readAsText(f);
  });
  $('reset-data').addEventListener('click', async () => {
    if (!confirm('همهٔ داده‌ها پاک می‌شوند. مطمئنید؟')) return;
    await Promise.all(['aiApps', 'linksRoot', 'settings', 'notes', 'todos', 'weatherCache', 'aparatCache', 'digijooMeta', 'recentSearches'].map(k => Store.remove(k)));
    location.reload();
  });
}

/* ---------- باز/بسته ستون‌ها ---------- */
function setupToggles() {
  const mobile = () => matchMedia('(max-width:900px)').matches;
  $('toggle-right').addEventListener('click', async () => {
    if (mobile()) {
      document.body.classList.toggle('drawer-right');
      document.body.classList.remove('drawer-left');
    } else {
      state.settings.widgets.sideRight = !state.settings.widgets.sideRight;
      await Store.set('settings', state.settings); applySettings();
      $('w-side-right').checked = state.settings.widgets.sideRight;
    }
  });
  $('toggle-left').addEventListener('click', async () => {
    if (mobile()) {
      document.body.classList.toggle('drawer-left');
      document.body.classList.remove('drawer-right');
    } else {
      state.settings.widgets.sideLeft = !state.settings.widgets.sideLeft;
      await Store.set('settings', state.settings); applySettings();
      $('w-side-left').checked = state.settings.widgets.sideLeft;
    }
  });
}

/* ---------- میان‌برها ---------- */
function setupKeys() {
  document.addEventListener('keydown', e => {
    const tag = document.activeElement.tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      e.preventDefault(); $('search-input').focus();
    }
    if (e.key === 'Escape') {
      closeModal();
      document.body.classList.remove('settings-open', 'drawer-left', 'drawer-right');
      $('engine-menu').classList.add('hidden');
      $('engine-btn').classList.remove('open');
    }
  });
}
/* ============================================================
   دیجی‌جو: درباره، خوش‌آمد، حمایت مالی، ویدیوهای آپارات
============================================================ */
function socialGridHtml() {
  return '<div class="social-grid">' + DIGIJOO.links.map(l =>
    `<a class="social-btn" href="${l.url}"><span>${l.icon}</span>${l.name}</a>`).join('') + '</div>';
}
function renderAboutLinks() {
  const el = $('about-links');
  if (el) el.innerHTML = socialGridHtml();
}

/* خوش‌آمد فقط بار اول نصب؛ پیام حمایت فقط بعد از ۷ روز و بعد از ۳۰ روز،
   هر کدام یک بار. بعد از آن فقط بخش «دربارهٔ دیجی‌جو» در تنظیمات می‌ماند. */
async function setupDigijooMeta() {
  const now = Date.now(), DAY = 864e5;
  let meta = await Store.get('digijooMeta', null);
  if (!meta || typeof meta !== 'object') meta = {};
  if (!meta.firstSeen) meta.firstSeen = now;
  const age = now - meta.firstSeen;
  const save = () => Store.set('digijooMeta', meta);

  if (!meta.welcomed) {
    meta.welcomed = true; await save();
    openModal(`
      <div class="modal-head"><h2>✦ به نئوتَب دیجی‌جو خوش آمدید</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
      <p class="welcome-text">این داشبورد شیشه‌ای ساخته‌شده توسط <b>دیجی‌جو | DIGijoo</b> است؛
      آموزش هوش مصنوعی و اپ‌های ادیت. ما را در شبکه‌های اجتماعی دنبال کنید:</p>
      ${socialGridHtml()}
      <div class="form-actions" style="margin-top:16px"><button class="primary-btn" id="m-start">شروع کنیم 🚀</button></div>`,
      () => { $('m-start').addEventListener('click', closeModal); });
    return;
  }
  if (age >= 30 * DAY && !meta.donate30) {
    meta.donate30 = true; meta.donate7 = true; await save();
    showDonateModal('یک ماهه که با نئوتَب دیجی‌جو همراهید ❤️');
  } else if (age >= 7 * DAY && !meta.donate7) {
    meta.donate7 = true; await save();
    showDonateModal('یک هفته‌ست که از نئوتَب دیجی‌جو استفاده می‌کنید ❤️');
  } else {
    await save();
  }
}
function showDonateModal(title) {
  openModal(`
    <div class="modal-head"><h2>${title}</h2><button class="icon-btn close-btn" id="m-close">✕</button></div>
    <p class="welcome-text">نئوتَب دیجی‌جو رایگان است و رایگان می‌ماند. اگر دوستش دارید،
    با یک حمایت مالی کوچک به ادامهٔ ساخت آموزش‌ها و ابزارهای رایگان دیجی‌جو کمک کنید.</p>
    <div class="form-actions" style="margin-top:14px">
      <button class="btn-ghost" id="m-later">بعداً</button>
      <a class="primary-btn donate-cta" href="${DIGIJOO.donate}">❤️ حمایت مالی از دیجی‌جو</a>
    </div>`,
    () => { $('m-later').addEventListener('click', closeModal); });
}

/* ---------- ویدیوهای کانال آپارات دیجی‌جو ----------
   نکتهٔ مهم: خروجی RSS آپارات موجودیت‌های HTML مثل &zwnj; دارد و XML معتبر
   نیست؛ DOMParser روی آن خطای تجزیه می‌دهد و هیچ ویدیویی پیدا نمی‌شود.
   برای همین RSS با تجزیه‌گر متنی امن خوانده می‌شود. */
function decodeEntities(t) {
  return String(t || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&zwnj;/g, '‌').replace(/&nbsp;/g, ' ')
    .replace(/&laquo;/g, '«').replace(/&raquo;/g, '»')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-fA-F]+);/g, (m, n) => { const c = parseInt(n, 16); return c <= 0x10FFFF ? String.fromCodePoint(c) : ''; })
    .replace(/&#(\d+);/g, (m, n) => { const c = +n; return c <= 0x10FFFF ? String.fromCodePoint(c) : ''; })
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, '')
    .trim();
}
function parseAparatRss(text, count) {
  const items = [];
  const blocks = String(text || '').match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const b of blocks) {
    const pick = tag => {
      const m = b.match(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>'));
      return m ? decodeEntities(m[1]) : '';
    };
    const link = pick('link');
    const title = pick('title');
    const id = link.replace(/\/$/, '').split('/').pop();
    if (id && title && safeUrl(link)) items.push({ id, title, link, thumb: null, date: pick('pubDate') });
    if (items.length >= count) break;
  }
  return items;
}
function relDateFa(d) {
  const t = Date.parse(d);
  if (!t) return '';
  const diff = Date.now() - t, DAY = 864e5;
  if (diff < 3600e3) return 'همین حالا';
  if (diff < DAY) return faDigits(Math.floor(diff / 3600e3)) + ' ساعت پیش';
  if (diff < 2 * DAY) return 'دیروز';
  if (diff < 30 * DAY) return faDigits(Math.floor(diff / DAY)) + ' روز پیش';
  return new Intl.DateTimeFormat('fa-IR', { day: 'numeric', month: 'long' }).format(new Date(t));
}
async function fetchTimeout(url, ms) {
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), ms || 8000);
  try { return await fetch(url, { signal: ctl.signal }); }
  finally { clearTimeout(to); }
}
async function aparatPoster(v) {
  const urls = [
    'https://www.aparat.com/api/fa/v1/video/video/show/videohash/' + encodeURIComponent(v.id),
    'https://www.aparat.com/etc/api/video/videohash/' + encodeURIComponent(v.id)
  ];
  for (const u of urls) {
    try {
      const r = await fetchTimeout(u, 6000);
      if (!r.ok) continue;
      const d = await r.json();
      const a = (d && d.data && d.data.attributes) || (d && d.video) || {};
      const poster = a.big_poster || a.poster || a.small_poster;
      if (poster && safeUrl(poster)) { v.thumb = poster; return; }
    } catch (e) { /* منبع بعدی */ }
  }
}
let aparatLoading = false;
async function setupAparat(force) {
  const list = $('aparat-list');
  if (!list || aparatLoading) return;
  aparatLoading = true;
  const count = Math.min(6, Math.max(3, Math.round(+state.settings.aparatCount) || 5));
  const cached = await Store.get('aparatCache', null);
  const hasCache = cached && Array.isArray(cached.videos) && cached.videos.length;
  if (hasCache) renderAparat(cached.videos.slice(0, count));
  const btn = $('aparat-refresh');
  if (btn) btn.classList.add('spinning');
  try {
    let items = null, lastErr = null;
    for (let attempt = 0; attempt < 2 && !items; attempt++) {
      try {
        const r = await fetchTimeout(DIGIJOO.aparatRss + '?_=' + Date.now(), 8000);
        if (!r.ok) throw new Error('rss ' + r.status);
        items = parseAparatRss(await r.text(), count);
        if (!items.length) throw new Error('rss empty');
      } catch (e) {
        lastErr = e; items = null;
        if (attempt === 0) await new Promise(res => setTimeout(res, 700));
      }
    }
    if (!items) throw lastErr || new Error('rss');
    if (hasCache) items.forEach(v => {
      const old = cached.videos.find(o => o.id === v.id);
      if (old && old.thumb) v.thumb = old.thumb;
    });
    renderAparat(items);
    await Promise.all(items.filter(v => !v.thumb).map(aparatPoster));
    renderAparat(items);
    await Store.set('aparatCache', { t: Date.now(), videos: items });
  } catch (e) {
    if (!hasCache) {
      list.innerHTML = `<a class="aparat-fallback" href="https://www.aparat.com/DIGijoo">
        ▶️ دیدن ویدیوهای دیجی‌جو در آپارات</a>`;
    }
  } finally {
    aparatLoading = false;
    if (btn) btn.classList.remove('spinning');
  }
}
function renderAparat(videos) {
  const list = $('aparat-list');
  if (!list) return;
  list.innerHTML = '';
  videos.forEach(v => {
    const link = safeUrl(v && v.link || '');
    if (!link) return;
    const a = document.createElement('a');
    a.className = 'aparat-item';
    a.href = link;
    a.title = v.title;
    const thumb = safeUrl(v.thumb || '')
      ? `<img src="${escAttr(safeUrl(v.thumb))}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : '<span class="aparat-thumb-fallback">▶</span>';
    const when = v.date ? `<span class="aparat-date">${esc(relDateFa(v.date))}</span>` : '';
    a.innerHTML = `<span class="aparat-thumb">${thumb}<span class="aparat-play">▶</span></span>
      <span class="aparat-meta"><span class="aparat-title">${esc(v.title)}</span>${when}</span>`;
    const img = a.querySelector('img');
    if (img) img.addEventListener('error', () => { img.replaceWith(Object.assign(document.createElement('span'), { className: 'aparat-thumb-fallback', textContent: '▶' })); });
    list.appendChild(a);
  });
}
document.addEventListener('click', e => {
  if (e.target && e.target.id === 'aparat-refresh') setupAparat(true);
});

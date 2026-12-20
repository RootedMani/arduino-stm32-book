{
const $ = id => document.getElementById(id);
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('ardBook.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ardBook.' + k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- code blocks with highlight + copy ---------- */
const KW = /^(void|int|float|bool|byte|const|unsigned|long|char|if|else|for|while|return|volatile|static|true|false|uint16_t|uint32_t|HIGH|LOW|OUTPUT|INPUT|INPUT_PULLUP|FALLING|#include)$/;
function hl(src) {
  let out = '', i = 0;
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("[^"\n]*")|(#include|\b[A-Za-z_]\w*\b)|(\b\d+(?:\.\d+)?(?:UL|L)?\b)/g;
  let m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(i, m.index));
    const t = esc(m[0]);
    if (m[1]) out += '<span class="c">' + t + '</span>';
    else if (m[2]) out += '<span class="s">' + t + '</span>';
    else if (m[3]) {
      const after = src.slice(re.lastIndex).match(/^\s*\(/);
      out += KW.test(m[0]) ? '<span class="k">' + t + '</span>' : after ? '<span class="f">' + t + '</span>' : t;
    } else out += '<span class="n">' + t + '</span>';
    i = re.lastIndex;
  }
  return out + esc(src.slice(i));
}
document.querySelectorAll('.code[data-code]').forEach(el => {
  const c = CODES[el.dataset.code];
  if (!c) return;
  el.innerHTML = '<div class="bar"><span>' + esc(c.name) + '</span><button type="button">Copy</button></div><pre><code>' + hl(c.src) + '</code></pre>';
  const b = el.querySelector('button');
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(c.src); b.textContent = 'Copied ✓'; }
    catch (e) { b.textContent = 'Select & copy'; const r = document.createRange(); r.selectNodeContents(el.querySelector('pre')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    setTimeout(() => b.textContent = 'Copy', 1800);
  });
});
document.querySelectorAll('pre code').forEach(c => c.style.background = 'none');

/* ---------- chapters, progress, map ---------- */
const CH = [
  ['ch1', 'با آردوینو آشنا شوید', 'اجزای برد و اولین برنامه'],
  ['ch2', 'برق در ده دقیقه', 'قانون اهم، مقاومت، بردبورد'],
  ['ch3', 'خروجی دیجیتال', 'پروژه: چراغ راهنمایی'],
  ['ch4', 'ورودی دیجیتال', 'پروژه: بازی سرعت عمل'],
  ['ch5', 'ورودی آنالوگ', 'پروژه: چراغ خواب خودکار'],
  ['ch6', 'PWM', 'نور نرم و کم و زیاد'],
  ['ch7', 'صدا و حرکت', 'پروژه: عقربهٔ سروو'],
  ['ch8', 'پروژهٔ بزرگ', 'بازی حافظهٔ نور و صدا'],
  ['ch9', 'سلام STM32', 'برد Nucleo و منطق ۳٫۳ ولت'],
  ['ch10', 'STM32 در Arduino IDE', 'ADC دوازده بیتی و وقفه'],
  ['ch11', 'رجیسترها', 'LED بدون digitalWrite'],
  ['ch12', 'CubeMX، CubeIDE و HAL', 'ابزارهای صنعتی'],
  ['ch13', 'پروژهٔ پایانی', 'ساز نوری با Nucleo']
];
let done = store.get('done', []);
function drawProgress() {
  $('map').innerHTML = CH.map(([id, t, s], k) => '<a href="#' + id + '" class="' + (k >= 8 ? 'st ' : '') + (done.includes(id) ? 'done' : '') + '"><b>' + (done.includes(id) ? '✓' : fa(k + 1)) + '</b><span>' + esc(t) + '<small>' + esc(s) + '</small></span></a>').join('');
  const p = done.length / CH.length;
  $('prog').firstElementChild.style.width = (p * 100) + '%';
  $('progText').textContent = done.length ? fa(done.length) + ' فصل از ' + fa(CH.length) + ' فصل را تمام کرده‌اید.' + (done.length === CH.length ? ' شما یک مهندس سیستم‌های نهفته‌اید!' : '') : 'هنوز فصلی را تمام نکرده‌اید. هر فصل را که تمام کردید، دکمهٔ «این فصل را تمام کردم» را بزنید.';
  document.querySelectorAll('[data-done]').forEach(b => { const on = done.includes(b.dataset.done); b.classList.toggle('on', on); b.textContent = on ? '✓ تمام شد' : 'این فصل را تمام کردم'; });
}
document.querySelectorAll('[data-done]').forEach(b => b.addEventListener('click', () => {
  const id = b.dataset.done;
  done = done.includes(id) ? done.filter(x => x !== id) : [...done, id];
  store.set('done', done); drawProgress();
}));
drawProgress();

const navLinks = [...document.querySelectorAll('#nav a')];
const navObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => {
    const on = a.getAttribute('href') === '#' + e.target.id;
    a.classList.toggle('on', on);
    if (on) a.scrollIntoView({block: 'nearest', inline: 'center'});
  });
}), {rootMargin: '-40% 0px -55% 0px'});
document.querySelectorAll('#start,section[id]').forEach(s => navObs.observe(s));

/* ---------- shopping list ---------- */
const SHOP = ['برد Arduino Uno R3 یا R4 با کابل USB', 'بردبورد (۴۰۰ یا ۸۳۰ سوراخه) و سیم جامپر نر به نر', 'LED قرمز، زرد و سبز (از هر کدام چند تا)', 'مقاومت ۲۲۰ یا ۳۳۰ اهم، ۱ کیلو و ۱۰ کیلو', '۳ دکمهٔ فشاری کوچک', 'پتانسیومتر ۱۰ کیلو', 'مقاومت نوری (LDR)', 'بوق پیزو پسیو', 'سروو موتور SG90', 'برای بخش دوم: برد STM32 Nucleo-F401RE و کابل Mini-USB آن'];
let shop = store.get('shop', []);
function drawShop() {
  $('shop').innerHTML = SHOP.map((t, i) => '<li><label style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" id="shop' + i + '" ' + (shop.includes(i) ? 'checked' : '') + ' style="width:22px;height:22px;accent-color:var(--teal)"> ' + esc(t) + '</label></li>').join('');
}
drawShop();
$('shop').addEventListener('change', e => {
  const i = +e.target.id.slice(4);
  shop = e.target.checked ? [...shop, i] : shop.filter(x => x !== i);
  store.set('shop', shop);
});

/* ---------- wiring steps ---------- */
let steps = store.get('steps', {});
document.querySelectorAll('ol.steps').forEach(ol => {
  const key = ol.dataset.steps;
  [...ol.children].forEach((li, i) => {
    li.tabIndex = 0; li.setAttribute('role', 'checkbox');
    const set = () => { const on = (steps[key] || []).includes(i); li.classList.toggle('ok', on); li.setAttribute('aria-checked', on); };
    const tog = e => {
      if (e.target.closest('a,button,.code')) return;
      const a = steps[key] || [];
      steps[key] = a.includes(i) ? a.filter(x => x !== i) : [...a, i];
      store.set('steps', steps); set();
    };
    li.addEventListener('click', tog);
    li.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tog(e); } });
    set();
  });
});

/* ---------- hotspots ---------- */
function hotspots(wrapId, infoId, spots) {
  const w = $(wrapId), info = $(infoId);
  spots.forEach(([x, y, t, d], i) => {
    const b = document.createElement('button');
    b.className = 'hs'; b.type = 'button'; b.style.left = x + '%'; b.style.top = y + '%';
    b.textContent = fa(i + 1); b.setAttribute('aria-label', t);
    b.addEventListener('click', () => {
      w.querySelectorAll('.hs').forEach(h => h.classList.remove('on')); b.classList.add('on');
      info.innerHTML = '<b>' + esc(t) + '</b><br>' + esc(d);
    });
    w.appendChild(b);
  });
}
hotspots('hsUno', 'hsUnoInfo', [
  [13, 30, 'درگاه USB', 'برنامه را از کامپیوتر می‌گیرد، برق ۵ ولت برد را تأمین می‌کند و پیام‌های Serial را جابه‌جا می‌کند.'],
  [10, 82, 'جک تغذیه', 'برای کار بدون کامپیوتر، آداپتور ۷ تا ۱۲ ولت را اینجا وصل کنید. تنظیم‌کنندهٔ روی برد آن را به ۵ ولت تبدیل می‌کند.'],
  [21, 11, 'دکمهٔ ریست', 'برنامه را از اول اجرا می‌کند. برنامه پاک نمی‌شود.'],
  [62, 10, 'پایه‌های دیجیتال ۰ تا ۱۳', 'ورودی و خروجی‌های روشن/خاموش. آن‌هایی که علامت ~ دارند PWM هم دارند. پایه‌های ۰ و ۱ برای USB استفاده می‌شوند؛ بهتر است خالی بمانند.'],
  [44, 24, 'LED با برچسب L', 'یک LED کوچک که به پایهٔ ۱۳ وصل است. اولین برنامهٔ ما همین را چشمک می‌زند.'],
  [44, 37, 'LEDهای TX و RX', 'وقتی داده از USB رد و بدل می‌شود چشمک می‌زنند؛ مثلاً هنگام فرستادن برنامه.'],
  [37, 34, 'تراشهٔ USB (ATmega16U2)', 'مترجم بین USB کامپیوتر و پایه‌های سریال تراشهٔ اصلی.'],
  [36, 50, 'کریستال ۱۶ مگاهرتز', 'ساعت برد. به پردازنده می‌گوید چقدر سریع کار کند: ۱۶ میلیون تیک در ثانیه.'],
  [67, 70, 'ATmega328P، مغز برد', 'میکروکنترلر اصلی: پردازنده، ۳۲ کیلوبایت حافظهٔ برنامه و ۲ کیلوبایت رم، همه در یک تراشه.'],
  [55, 91, 'پایه‌های تغذیه', '5V، 3.3V و GND برای تغذیهٔ مدارهای شما. GND همان صفر ولت یا «زمین» است.'],
  [83, 91, 'ورودی‌های آنالوگ A0 تا A5', 'ولتاژ بین ۰ تا ۵ ولت را به عددی بین ۰ تا ۱۰۲۳ تبدیل می‌کنند.'],
  [89, 48, 'هدر ICSP', 'برای برنامه‌ریزی مستقیم تراشه بدون USB. فعلاً لازمش نداریم.']
]);
hotspots('hsNuc', 'hsNucInfo', [
  [40, 20, 'ST-LINK/V2-1', 'نیمهٔ بالای برد یک برنامه‌ریز و دیباگر کامل است. اگر روزی بخواهید، می‌شود آن را جدا کرد و برای بردهای دیگر استفاده کرد.'],
  [62, 10, 'درگاه Mini-USB', 'برق، برنامه‌ریزی و درگاه سریال مجازی (Serial) همه از همین یک کابل.'],
  [83, 12, 'LED COM (LD1)', 'وضعیت ارتباط ST-LINK با کامپیوتر را نشان می‌دهد.'],
  [37, 39, 'دکمهٔ آبی کاربر (B1)', 'به پایهٔ PC13 وصل است. فشرده یعنی LOW.'],
  [59, 39, 'دکمهٔ ریست (B2)', 'برنامه را از اول اجرا می‌کند.'],
  [45, 68, 'STM32F401RE', 'هستهٔ ARM Cortex-M4 با واحد ممیز شناور، ۸۴ مگاهرتز، ۵۱۲ کیلوبایت فلش و ۹۶ کیلوبایت رم.'],
  [78, 66, 'هدر سازگار با آردوینو', 'همان چیدمان D0 تا D15 آردوینو Uno. LD2 سبز روی D13 (پایهٔ PA5) است.'],
  [17, 72, 'تغذیه و A0 تا A5', 'به جای 5V، در پروژه‌های STM32 از 3V3 استفاده کنید. ورودی‌های آنالوگ حداکثر ۳٫۳ ولت.'],
  [9, 58, 'هدرهای Morpho', 'دو ردیف پایهٔ بلند در لبه‌ها که به همهٔ پایه‌های تراشه دسترسی می‌دهند؛ خیلی بیشتر از هدر آردوینو.']
]);

/* ---------- blink playground ---------- */
{
  let timer = null, step = 0, prog = [], t0 = 0;
  const led = $('blinkLed'), log = $('blinkLog'), err = $('blinkErr');
  const stop = () => { clearTimeout(timer); timer = null; led.classList.remove('lit'); };
  function parse(txt) {
    const out = [];
    const lines = txt.split('\n');
    for (let n = 0; n < lines.length; n++) {
      const l = lines[n].replace(/\/\/.*$/, '').trim();
      if (!l) continue;
      let m = l.match(/^digitalWrite\s*\(\s*(13|LED_BUILTIN)\s*,\s*(HIGH|LOW)\s*\)\s*;$/);
      if (m) { out.push(['w', m[2] === 'HIGH']); continue; }
      m = l.match(/^delay\s*\(\s*(\d+)\s*\)\s*;$/);
      if (m) { out.push(['d', +m[1]]); continue; }
      if (/;\s*$/.test(l) === false) throw 'خط ' + fa(n + 1) + ': سمی‌کالن (;) آخر خط را فراموش کرده‌اید.';
      throw 'خط ' + fa(n + 1) + ': این دستور را نمی‌شناسم. فقط digitalWrite(13, HIGH/LOW); و delay(عدد); مجازند.';
    }
    if (!out.length) throw 'loop خالی است.';
    if (!out.some(x => x[0] === 'd' && x[1] >= 10)) throw 'بدون delay همه چیز آن‌قدر سریع اتفاق می‌افتد که چیزی نمی‌بینید. حداقل یک delay بگذارید.';
    return out;
  }
  function tick() {
    const [op, v] = prog[step];
    step = (step + 1) % prog.length;
    if (op === 'w') {
      led.classList.toggle('lit', v);
      log.textContent += ((performance.now() - t0) / 1000).toFixed(2) + 's  pin13 = ' + (v ? 'HIGH' : 'LOW') + '\n';
      if (log.textContent.length > 3000) log.textContent = log.textContent.slice(-1500);
      log.scrollTop = log.scrollHeight;
      timer = setTimeout(tick, 0);
    } else timer = setTimeout(tick, Math.min(v, 10000));
  }
  $('blinkRun').addEventListener('click', () => {
    stop(); err.textContent = '';
    try { prog = parse($('blinkCode').value); } catch (e) { err.textContent = e; return; }
    step = 0; t0 = performance.now(); log.textContent = ''; tick();
  });
  $('blinkStop').addEventListener('click', stop);
  $('blinkSOS').addEventListener('click', () => {
    const d = (on, off) => 'digitalWrite(13, HIGH);\ndelay(' + on + ');\ndigitalWrite(13, LOW);\ndelay(' + off + ');\n';
    $('blinkCode').value = '// S\n' + d(200, 200).repeat(3) + '// O\n' + d(600, 200).repeat(3) + '// S\n' + d(200, 200).repeat(3) + 'delay(1500);';
    $('blinkRun').click();
  });
}

/* ---------- LED resistor calculator ---------- */
{
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const std = r => { for (let d = 1; d < 1e6; d *= 10) for (const e of E12) if (e * d >= r) return e * d; return r; };
  const fmt = r => r >= 1000 ? fa((r / 1000).toString().replace('.', '٫')) + ' کیلو' : fa(Math.round(r)) + ' Ω';
  function calc() {
    const V = +$('ohmV').value, Vf = +$('ohmC').value, mA = +$('ohmI').value;
    $('ohmIv').textContent = fa(mA);
    const R = (V - Vf) / (mA / 1000);
    if (R <= 0) { $('ohmR').textContent = '—'; $('ohmStd').textContent = '—'; $('ohmMsg').textContent = 'ولتاژ منبع برای روشن کردن این LED کافی نیست.'; return; }
    const S = std(R);
    $('ohmR').textContent = fmt(R); $('ohmStd').textContent = fmt(S);
    const real = (V - Vf) / S * 1000;
    let msg = 'با مقاومت ' + fmt(S) + '، جریان واقعی حدود ' + fa(real.toFixed(1).replace('.', '٫')) + ' میلی‌آمپر می‌شود. ';
    if (real > 20) msg += 'این برای پایه‌های آردوینو زیاد است!';
    else if (real > 8 && V === 5) msg += 'برای Uno R3 خوب است، ولی روی Uno R4 (حداکثر ۸ میلی‌آمپر) مقاومت بزرگ‌تری بگذارید.';
    else msg += 'برای هر دو برد Uno و STM32 امن است.';
    $('ohmMsg').textContent = msg;
  }
  ['ohmV', 'ohmC', 'ohmI'].forEach(i => $(i).addEventListener('input', calc));
  calc();
}

/* ---------- resistor color code ---------- */
{
  const COL = [['سیاه', '#111'], ['قهوه‌ای', '#7a4a1e'], ['قرمز', '#d62828'], ['نارنجی', '#f77f00'], ['زرد', '#fcbf49'], ['سبز', '#2a9d4b'], ['آبی', '#1d5fd1'], ['بنفش', '#7b3fb5'], ['خاکستری', '#888'], ['سفید', '#f4f4f4']];
  const sel = $('rccSel');
  const mk = (id, lab, max) => '<label for="' + id + '">' + lab + '<select id="' + id + '">' + COL.slice(0, max).map((c, i) => '<option value="' + i + '">' + c[0] + '</option>').join('') + '</select></label>';
  sel.innerHTML = mk('rc1', 'رقم اول', 10) + mk('rc2', 'رقم دوم', 10) + mk('rc3', 'تعداد صفر', 7);
  function draw() {
    const a = +$('rc1').value, b = +$('rc2').value, c = +$('rc3').value;
    const v = (a * 10 + b) * 10 ** c;
    const x = [150, 190, 230];
    $('rccSvg').innerHTML = '<line x1="10" y1="55" x2="430" y2="55" stroke="#9aa" stroke-width="5"/><rect x="110" y="25" width="220" height="60" rx="26" fill="#e8d3a6" stroke="#b79b62" stroke-width="2"/>' +
      [a, b, c].map((k, i) => '<rect x="' + x[i] + '" y="25" width="18" height="60" fill="' + COL[k][1] + '"/>').join('') +
      '<rect x="285" y="25" width="16" height="60" fill="#d4a017"/>';
    $('rccOut').textContent = (v >= 1e6 ? fa(String(v / 1e6).replace('.', '٫')) + ' مگا' : v >= 1000 ? fa(String(v / 1000).replace('.', '٫')) + ' کیلو' : fa(v)) + ' اهم';
  }
  sel.addEventListener('change', draw);
  document.querySelectorAll('[data-r]').forEach(btn => btn.addEventListener('click', () => {
    const s = String(+btn.dataset.r);
    $('rc1').value = s[0]; $('rc2').value = s[1]; $('rc3').value = s.length - 2; draw();
  }));
  $('rc1').value = 2; $('rc2').value = 2; $('rc3').value = 1; draw();
}

/* ---------- breadboard explorer ---------- */
{
  const svg = $('bb'), N = 30, X0 = 44, DX = 19;
  const rowsY = {'+t': 22, '-t': 40, a: 72, b: 90, c: 108, d: 126, e: 144, f: 178, g: 196, h: 214, i: 232, j: 250, '-b': 0, '+b': 0};
  const rowList = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  svg.setAttribute('viewBox', '0 0 640 300');
  rowsY.f = 172; rowsY.g = 190; rowsY.h = 208; rowsY.i = 226; rowsY.j = 244; rowsY['-b'] = 266; rowsY['+b'] = 284;
  let h = '<rect x="4" y="6" width="632" height="290" rx="12" fill="#f3efe6" stroke="#d7cfbd"/><rect x="20" y="155" width="600" height="6" rx="3" fill="#ddd4c2"/>' +
    '<line x1="30" y1="12" x2="610" y2="12" stroke="#d62828" stroke-width="2"/><line x1="30" y1="50" x2="610" y2="50" stroke="#1d5fd1" stroke-width="2"/>' +
    '<line x1="30" y1="258" x2="610" y2="258" stroke="#1d5fd1" stroke-width="2"/><line x1="30" y1="293" x2="610" y2="293" stroke="#d62828" stroke-width="2"/>' +
    '<text x="16" y="26" font-size="13" fill="#d62828">+</text><text x="16" y="44" font-size="13" fill="#1d5fd1">−</text><text x="16" y="270" font-size="13" fill="#1d5fd1">−</text><text x="16" y="288" font-size="13" fill="#d62828">+</text>';
  rowList.forEach(r => h += '<text x="28" y="' + (rowsY[r] + 4) + '" font-size="11" fill="#998" text-anchor="middle">' + r + '</text>');
  for (let c = 0; c < N; c++) {
    if (c % 5 === 0) h += '<text x="' + (X0 + c * DX) + '" y="62" font-size="10" fill="#998" text-anchor="middle">' + (c + 1) + '</text>';
    for (const r of Object.keys(rowsY)) {
      const rail = r.length === 2;
      if (rail && c % 6 === 5) continue; // gaps between rail groups
      h += '<circle r="5" cx="' + (X0 + c * DX) + '" cy="' + rowsY[r] + '" fill="#3b3a36" data-r="' + r + '" data-c="' + c + '"><title>' + r + (c + 1) + '</title></circle>';
    }
  }
  svg.innerHTML = h;
  svg.addEventListener('click', e => {
    const t = e.target.closest('circle'); if (!t) return;
    const r = t.dataset.r, c = +t.dataset.c;
    const rail = r.length === 2, top = 'abcde'.includes(r);
    let n = 0;
    svg.querySelectorAll('circle').forEach(k => {
      const kr = k.dataset.r, kc = +k.dataset.c;
      const on = rail ? kr === r : (kc === c && !(kr.length === 2) && ('abcde'.includes(kr) === top));
      k.setAttribute('fill', k === t ? '#ff5a36' : on ? '#00a3ad' : '#3b3a36');
      k.setAttribute('r', on ? 6 : 5);
      if (on) n++;
    });
    $('bbInfo').textContent = rail
      ? 'این سوراخ روی خط تغذیهٔ ' + (r[0] === '+' ? 'مثبت' : 'منفی') + ' است. هر ' + fa(n) + ' سوراخ این خط به هم وصل‌اند و معمولاً ۵ ولت یا GND را به همه جای بردبورد می‌برند.'
      : 'سوراخ ' + r + (c + 1) + ': پنج سوراخ ' + (top ? 'a تا e' : 'f تا j') + ' در ستون ' + fa(c + 1) + ' به هم وصل‌اند. شیار وسط دو نیمه را از هم جدا می‌کند.';
  });
}

/* ---------- pull-up demo ---------- */
{
  const b = $('pullBtn');
  const set = p => {
    $('pullSw').setAttribute('x2', p ? 150 : 180); $('pullSw').setAttribute('y2', p ? 180 : 172);
    $('pullVal').textContent = p ? 'LOW' : 'HIGH';
    $('pullVal').style.color = p ? 'var(--hot)' : 'var(--teal)';
    $('pullTxt').textContent = p ? 'دکمه فشرده است؛ پایه مستقیم به GND وصل شده و جریان کوچکی از مقاومت به زمین می‌رود.' : 'دکمه رها است؛ مقاومت پایه را به ۵ ولت می‌کشد.';
  };
  b.addEventListener('pointerdown', e => { e.preventDefault(); set(true); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => set(false)));
  b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true); } });
  b.addEventListener('keyup', () => set(false));
}

/* ---------- reaction game (browser) ---------- */
{
  let state = 'idle', t0 = 0, timer = null, best = store.get('best', 0);
  const led = $('rgLed'), btn = $('rgBtn'), msg = $('rgMsg');
  const showBest = () => $('rgBest').textContent = best ? 'بهترین زمان شما: ' + fa(best) + ' میلی‌ثانیه' : '';
  showBest();
  btn.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (state === 'idle') {
      state = 'wait'; btn.textContent = 'صبر کنید...'; msg.textContent = 'منتظر چراغ باشید...';
      timer = setTimeout(() => { state = 'go'; led.classList.add('lit'); btn.textContent = 'الان!'; t0 = performance.now(); }, 2000 + Math.random() * 3000);
    } else if (state === 'wait') {
      clearTimeout(timer); state = 'idle'; btn.textContent = 'دوباره'; msg.textContent = 'زود زدید! این همان «Too early» در کد است.';
    } else if (state === 'go') {
      const rt = Math.round(performance.now() - t0);
      led.classList.remove('lit'); state = 'idle'; btn.textContent = 'دوباره';
      msg.textContent = 'زمان شما: ' + fa(rt) + ' میلی‌ثانیه. ' + (rt < 250 ? 'عالی!' : rt < 350 ? 'خوب است.' : 'با تمرین بهتر می‌شود.');
      if (!best || rt < best) { best = rt; store.set('best', best); showBest(); }
    }
  });
}

/* ---------- ADC widget ---------- */
{
  function upd() {
    const s = $('adcS').checked, f = +$('adcK').value / 1000;
    const vref = s ? 3.3 : 5, max = s ? 4095 : 1023;
    const raw = Math.round(f * max);
    $('adcV').textContent = (f * vref).toFixed(2) + ' V';
    $('adcR').textContent = raw;
    const m = Math.floor(raw * 255 / max);
    $('adcM').textContent = m;
    const L = $('adcL');
    L.style.background = 'rgb(' + (90 + m * 0.65) + ',' + (29 + m * 0.1) + ',23)';
    L.style.boxShadow = '0 0 ' + (m / 8) + 'px ' + (m / 30) + 'px rgba(255,59,47,' + (m / 400) + ')';
  }
  ['adcK', 'adcU', 'adcS'].forEach(i => $(i).addEventListener('input', upd));
  upd();
}

/* ---------- PWM widget ---------- */
{
  function upd() {
    const v = +$('pwmS').value, d = v / 255;
    $('pwmN').textContent = v; $('pwmD').textContent = fa(Math.round(d * 100)) + '٪';
    $('pwmV').textContent = (5 * d).toFixed(2) + ' V';
    let p = 'M0,100 ';
    for (let k = 0; k < 4; k++) {
      const x = k * 100, w = d * 100;
      p += (w > 0 ? 'L' + x + ',100 L' + x + ',15 L' + (x + w) + ',15 L' + (x + w) + ',100 ' : '') + 'L' + (x + 100) + ',100 ';
    }
    $('pwmW').innerHTML = '<line x1="0" y1="15" x2="400" y2="15" stroke="var(--line)" stroke-dasharray="4"/><path d="' + p + '" fill="none" stroke="var(--hot)" stroke-width="3" vector-effect="non-scaling-stroke"/>' +
      '<line x1="0" y1="' + (100 - 85 * d) + '" x2="400" y2="' + (100 - 85 * d) + '" stroke="var(--teal)" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/>' +
      '<text x="4" y="12" font-size="10" fill="currentColor">5V</text><text x="4" y="114" font-size="10" fill="currentColor">0V</text>';
    const L = $('pwmL');
    L.style.background = 'rgb(' + (90 + v * 0.65) + ',' + (29 + v * 0.1) + ',23)';
    L.style.boxShadow = '0 0 ' + (v / 8) + 'px ' + (v / 30) + 'px rgba(255,59,47,' + (v / 400) + ')';
  }
  $('pwmS').addEventListener('input', upd); upd();
}

/* ---------- Simon (browser) ---------- */
{
  const pads = [...$('sgPad').children], FREQ = [262, 330, 392];
  let seq = [], pos = 0, busy = true, ac = null, best = store.get('simon', 0);
  const msg = $('sgMsg');
  const beep = (f, ms) => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'square'; o.frequency.value = f; g.gain.value = 0.05;
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000);
    } catch (e) {}
  };
  const flash = (i, ms) => new Promise(r => { pads[i].classList.add('lit'); beep(FREQ[i], ms); setTimeout(() => { pads[i].classList.remove('lit'); setTimeout(r, 120); }, ms); });
  const showBest = () => msg.textContent = best ? 'رکورد شما: ' + fa(best) + ' قدم' : 'رکورد شما اینجا نمایش داده می‌شود.';
  showBest();
  async function round() {
    busy = true; seq.push(Math.floor(Math.random() * 3)); pos = 0;
    msg.textContent = 'دور ' + fa(seq.length) + ': نگاه کنید...';
    await new Promise(r => setTimeout(r, 600));
    for (const i of seq) await flash(i, Math.max(220, 420 - seq.length * 12));
    busy = false; msg.textContent = 'حالا شما!';
  }
  $('sgStart').addEventListener('click', () => { seq = []; round(); });
  pads.forEach((p, i) => p.addEventListener('click', async () => {
    if (busy) return;
    busy = true; await flash(i, 200);
    if (i !== seq[pos]) {
      beep(110, 700);
      const score = seq.length - 1;
      if (score > best) { best = score; store.set('simon', best); }
      msg.textContent = 'باختید! امتیاز: ' + fa(score) + ' قدم. ' + (best ? 'رکورد: ' + fa(best) : '');
      seq = []; return;
    }
    pos++;
    if (pos === seq.length) round(); else busy = false;
  }));
}

/* ---------- spec bars ---------- */
{
  const S = [
    ['پهنای پردازنده', 8, 32, 'بیت', 'بیت'],
    ['سرعت ساعت', 16, 84, 'مگاهرتز', 'مگاهرتز'],
    ['حافظهٔ برنامه (فلش)', 32, 512, 'کیلوبایت', 'کیلوبایت'],
    ['رم', 2, 96, 'کیلوبایت', 'کیلوبایت'],
    ['دقت ADC', 10, 12, 'بیت', 'بیت'],
    ['ولتاژ کاری پایه‌ها', 5, 3.3, 'ولت', 'ولت']
  ];
  $('spec').innerHTML = S.map(([t, u, s, a]) => {
    const m = Math.max(u, s);
    const f = x => fa(String(x).replace('.', '٫'));
    return '<div class="r"><b>' + t + '</b><div class="bar"><em>Uno R3</em><i class="u" style="width:' + (u / m * 70) + '%"></i>' + f(u) + ' ' + a + '</div><div class="bar"><em>F401RE</em><i class="s" style="width:' + (s / m * 70) + '%"></i>' + f(s) + ' ' + a + '</div></div>';
  }).join('');
}

/* ---------- register widget ---------- */
{
  let moder = 0, odr = 0;
  const bits = (id, get, setv) => {
    const el = $(id);
    const draw = () => {
      el.innerHTML = Array.from({length: 16}, (_, k) => {
        const b = 15 - k, one = (get() >> b) & 1;
        const p5 = id === 'regM' ? (b === 10 || b === 11) : b === 5;
        return '<div style="display:grid;gap:2px"><button type="button" data-b="' + b + '" class="' + (one ? 'one ' : '') + (p5 ? 'pin5' : '') + '" aria-label="bit ' + b + '">' + one + '</button><small>' + b + '</small></div>';
      }).join('');
    };
    el.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; setv(get() ^ (1 << +t.dataset.b)); draw(); upd(); });
    draw();
  };
  const hex = v => '0x' + v.toString(16).toUpperCase().padStart(4, '0');
  function upd() {
    $('regMv').textContent = hex(moder); $('regOv').textContent = hex(odr);
    const clk = $('regClk').checked, mode = (moder >> 10) & 3, out = (odr >> 5) & 1;
    const lit = clk && mode === 1 && out === 1;
    const L = $('regL');
    L.style.background = lit ? '#2fe36a' : '#13421f';
    L.style.boxShadow = lit ? '0 0 28px 8px rgba(47,227,106,.6)' : 'none';
    $('regMsg').textContent = !clk ? 'ساعت درگاه A خاموش است؛ هر چه در رجیسترهای GPIOA بنویسید اثری ندارد. اول GPIOAEN را روشن کنید.'
      : mode === 0 ? 'پایهٔ ۵ هنوز ورودی است (MODER5 = 00). بیت ۱۰ را ۱ کنید تا 01 یعنی خروجی شود.'
      : mode === 2 ? 'MODER5 = 10 یعنی «تابع جایگزین» (مثلاً برای تایمر یا SPI)، نه خروجی معمولی.'
      : mode === 3 ? 'MODER5 = 11 یعنی حالت آنالوگ. ما 01 می‌خواهیم.'
      : !out ? 'پایه خروجی است. حالا بیت ۵ رجیستر ODR را ۱ کنید.'
      : 'LD2 روشن شد! دقیقاً همین کار را digitalWrite پشت صحنه انجام می‌دهد.';
  }
  bits('regM', () => moder, v => moder = v);
  bits('regO', () => odr, v => odr = v);
  $('regClk').addEventListener('change', upd);
  upd();
}

/* ---------- quizzes ---------- */
const QUIZ = {
  ch1: [
    ['تابع setup() چند بار اجرا می‌شود؟', ['هر ثانیه یک بار', 'فقط یک بار، وقتی برد روشن یا ریست می‌شود', 'هر بار بعد از loop()'], 1, 'setup برای آماده‌سازی است و یک بار اجرا می‌شود. loop است که تکرار می‌شود.'],
    ['delay(500) برنامه را چقدر متوقف می‌کند؟', ['۵۰۰ ثانیه', 'نیم ثانیه', '۵ ثانیه'], 1, 'واحد delay میلی‌ثانیه است: ۵۰۰ میلی‌ثانیه = نیم ثانیه.'],
    ['مغز آردوینو Uno R3 کدام است؟', ['ATmega16U2', 'کریستال ۱۶ مگاهرتز', 'ATmega328P'], 2, 'ATmega16U2 فقط مترجم USB است. برنامهٔ شما روی ATmega328P اجرا می‌شود.']
  ],
  ch2: [
    ['اگر ولتاژ ۵ ولت و مقاومت ۵۰۰ اهم باشد، جریان چقدر است؟', ['۱۰ میلی‌آمپر', '۱۰۰ میلی‌آمپر', '۲۵۰۰ آمپر'], 0, 'I = V ÷ R = ۵ ÷ ۵۰۰ = ۰٫۰۱ آمپر = ۱۰ میلی‌آمپر.'],
    ['پایهٔ بلند LED چیست؟', ['کاتد (−)', 'آند (+)', 'فرقی ندارد'], 1, 'پایهٔ بلند آند است و باید به سمت مثبت (مثلاً پایهٔ آردوینو) برود.'],
    ['در بردبورد، کدام سوراخ‌ها به هم وصل‌اند؟', ['همهٔ سوراخ‌های یک ردیف افقی در وسط', 'پنج سوراخ یک ستون در هر نیمه', 'هیچ‌کدام'], 1, 'در وسط، هر ستون پنج‌تایی (a تا e یا f تا j) یک گره است. خط‌های کناری افقی‌اند.'],
    ['نوارهای قرمز، قرمز، قهوه‌ای یعنی:', ['۲۲ اهم', '۲۲۰ اهم', '۲٫۲ کیلو'], 1, '۲ و ۲، با یک صفر: ۲۲۰ اهم.']
  ],
  ch3: [
    ['digitalWrite(8, HIGH) روی Uno چه ولتاژی به پایهٔ ۸ می‌دهد؟', ['حدود ۵ ولت', 'حدود ۳٫۳ ولت', '۰ ولت'], 0, 'HIGH روی Uno یعنی ۵ ولت. روی STM32 یعنی ۳٫۳ ولت.'],
    ['چرا به جای عدد ۱۰ می‌نویسیم const byte RED = 10؟', ['سریع‌تر اجرا می‌شود', 'خوانا است و تغییرش فقط یک جا لازم دارد', 'آردوینو عدد را نمی‌فهمد'], 1, 'اسم‌های معنی‌دار کد را خوانا می‌کنند و تغییر پایه فقط یک خط را عوض می‌کند.'],
    ['LED را برعکس وصل کرده‌اید. چه می‌شود؟', ['می‌سوزد', 'روشن نمی‌شود ولی آسیبی نمی‌بیند', 'آردوینو خاموش می‌شود'], 1, 'LED یک دیود است و جریان را فقط در یک جهت رد می‌کند. در ولتاژ ۵ ولت معکوس آسیبی نمی‌بیند.']
  ],
  ch4: [
    ['با INPUT_PULLUP، وقتی دکمه فشرده است چه می‌خوانیم؟', ['HIGH', 'LOW', 'عددی تصادفی'], 1, 'دکمه پایه را به GND وصل می‌کند، پس LOW می‌خوانیم.'],
    ['پایهٔ ورودی که به هیچ چیز وصل نیست:', ['همیشه LOW است', 'همیشه HIGH است', 'معلق است و ممکن است هر چیزی بخواند'], 2, 'پایهٔ معلق نویز می‌گیرد. برای همین بالاکش یا پایین‌کش لازم است.'],
    ['چرا بعد از تشخیص فشار دکمه کمی delay می‌گذاریم؟', ['تا LED خنک شود', 'تا لرزش تیغه‌های دکمه چند فشار حساب نشود', 'برای صرفه‌جویی در برق'], 1, 'به این کار debounce یا ضدلرزش می‌گویند.']
  ],
  ch5: [
    ['analogRead روی Uno چه بازه‌ای برمی‌گرداند؟', ['۰ تا ۲۵۵', '۰ تا ۱۰۲۳', '۰ تا ۵'], 1, 'ADC ده بیتی: ۲ به توان ۱۰ = ۱۰۲۴ حالت، از ۰ تا ۱۰۲۳.'],
    ['map(512, 0, 1023, 0, 100) تقریباً چقدر است؟', ['۵۰', '۵۱۲', '۱۰۰'], 0, 'map نسبت را حفظ می‌کند: ۵۱۲ تقریباً وسط ۰ تا ۱۰۲۳ است، پس جواب حدود ۵۰ است.'],
    ['چرا LDR را با یک مقاومت ثابت سری می‌کنیم؟', ['تا LDR نسوزد', 'چون آردوینو ولتاژ می‌خواند، نه مقاومت؛ مقسم ولتاژ تغییر مقاومت را به تغییر ولتاژ تبدیل می‌کند', 'برای زیبایی'], 1, 'مقسم ولتاژ پل بین مقاومت متغیر و ورودی آنالوگ است.']
  ],
  ch6: [
    ['analogWrite(9, 255) یعنی:', ['خاموش', 'نیمه‌روشن', 'همیشه روشن'], 2, '۲۵۵ بیشترین مقدار و یعنی چرخهٔ کار ۱۰۰٪.'],
    ['کدام پایهٔ Uno PWM ندارد؟', ['۹', '۶', '۷'], 2, 'پایه‌های PWM در Uno: 3، 5، 6، 9، 10، 11. پایهٔ ۷ علامت ~ ندارد.'],
    ['ولتاژ میانگین PWM با چرخهٔ کار ۵۰٪ روی Uno:', ['۲٫۵ ولت', '۵ ولت', '۰ ولت'], 0, 'نیمی از زمان ۵ ولت و نیمی ۰ ولت: میانگین ۲٫۵ ولت.']
  ],
  ch7: [
    ['سیم نارنجی (یا زرد) سروو SG90 چیست؟', ['GND', 'سیگنال', '۵ ولت'], 1, 'قهوه‌ای GND، قرمز ۵ ولت و نارنجی سیگنال.'],
    ['servo.write(90) سروو را کجا می‌برد؟', ['ابتدای مسیر', 'وسط مسیر', 'می‌چرخاند تا ابد'], 1, 'بازهٔ سروو ۰ تا ۱۸۰ درجه است و ۹۰ وسط آن.'],
    ['برای چهار سروو بزرگ، تغذیه از کجا باشد؟', ['پایهٔ 5V آردوینو', 'منبع جدا، با GND مشترک با آردوینو', 'پایه‌های دیجیتال'], 1, 'موتورها جریان زیادی می‌کشند. GND مشترک لازم است تا سیگنال مرجع درستی داشته باشد.']
  ],
  ch8: [
    ['اولین خانهٔ آرایهٔ seq کدام است؟', ['seq[1]', 'seq[0]', 'seq[-1]'], 1, 'در C و C++ شماره‌گذاری آرایه از صفر شروع می‌شود.'],
    ['random(3) چه عددهایی می‌دهد؟', ['۱، ۲ یا ۳', '۰، ۱ یا ۲', '۰ تا ۳'], 1, 'حد بالا خودش شامل نمی‌شود: ۰، ۱ یا ۲.'],
    ['چرا هر بخش مدار را جدا آزمایش می‌کنیم؟', ['چون قانون است', 'تا اگر خطایی بود، بدانیم کجا را بگردیم', 'برای مصرف برق کمتر'], 1, 'ساخت قدم‌به‌قدم مهم‌ترین عادت عیب‌یابی است.']
  ],
  ch9: [
    ['HIGH روی پایه‌های STM32F401 چند ولت است؟', ['۵ ولت', '۳٫۳ ولت', '۱۲ ولت'], 1, 'STM32 با ۳٫۳ ولت کار می‌کند.'],
    ['ST-LINK روی برد Nucleo چه کاری می‌کند؟', ['فقط برق می‌دهد', 'برنامه‌ریزی، دیباگ و درگاه سریال', 'به اینترنت وصل می‌شود'], 1, 'ST-LINK برنامه‌ریز و دیباگر است و یک درگاه سریال مجازی هم می‌سازد.'],
    ['کدام یک ۳۲ بیتی است؟', ['ATmega328P', 'STM32F401RE', 'هر دو'], 1, 'STM32 هستهٔ ARM Cortex-M ۳۲ بیتی دارد؛ ATmega328P هشت بیتی است.']
  ],
  ch10: [
    ['LED_BUILTIN روی Nucleo-F401RE کدام پایه است؟', ['PC13', 'PA5', 'PB0'], 1, 'LD2 سبز به PA5 (همان D13) وصل است. PC13 دکمهٔ آبی است.'],
    ['بعد از analogReadResolution(12)، بیشترین عدد analogRead چیست؟', ['۱۰۲۳', '۴۰۹۵', '۲۵۵'], 1, '۲ به توان ۱۲ منهای ۱ = ۴۰۹۵.'],
    ['متغیری که در تابع وقفه تغییر می‌کند باید:', ['volatile باشد', 'float باشد', 'const باشد'], 0, 'volatile به کامپایلر می‌گوید مقدار ممکن است ناگهان عوض شود.']
  ],
  ch11: [
    ['چرا قبل از استفاده از GPIOA باید ساعت آن را روشن کنیم؟', ['برای سرعت بیشتر', 'چون بخش‌ها برای صرفه‌جویی در برق خاموش‌اند', 'لازم نیست'], 1, 'در STM32 ساعت هر بخش جدا روشن می‌شود تا برق هدر نرود.'],
    ['MODER برای هر پایه چند بیت دارد؟', ['۱', '۲', '۴'], 1, 'دو بیت: 00 ورودی، 01 خروجی، 10 تابع جایگزین، 11 آنالوگ.'],
    ['x &= ~(1UL << 3) چه می‌کند؟', ['بیت ۳ را ۱ می‌کند', 'بیت ۳ را ۰ می‌کند', 'بیت ۳ را برعکس می‌کند'], 1, '~ ماسک را برعکس می‌کند و & همهٔ بیت‌ها جز بیت ۳ را نگه می‌دارد.']
  ],
  ch12: [
    ['کد خودتان را در main.c کجا بنویسید؟', ['هر جا', 'بین USER CODE BEGIN و USER CODE END', 'فقط بالای فایل'], 1, 'هر چیز بیرون این بخش‌ها با ساخت دوبارهٔ کد پاک می‌شود.'],
    ['HAL_Delay(500) چه می‌کند؟', ['۵۰۰ میکروثانیه صبر', '۵۰۰ میلی‌ثانیه صبر', 'LED را ۵۰۰ بار چشمک می‌زند'], 1, 'مثل delay آردوینو، بر حسب میلی‌ثانیه.'],
    ['HAL_GPIO_EXTI_Callback کی اجرا می‌شود؟', ['هر ثانیه', 'وقتی وقفهٔ خارجی یک پایه رخ دهد', 'فقط در شروع برنامه'], 1, 'HAL بعد از رسیدگی به وقفهٔ EXTI این تابع را با شمارهٔ پایه صدا می‌زند.']
  ],
  ch13: [
    ['چرا LDR را در این پروژه به 3V3 وصل می‌کنیم؟', ['صدای بهتری دارد', 'ورودی آنالوگ STM32 نباید بیش از ۳٫۳ ولت ببیند', 'فرقی ندارد'], 1, 'ADC در STM32 با مرجع ۳٫۳ ولت کار می‌کند و ولتاژ بیشتر می‌تواند آسیب بزند.'],
    ['constrain(i, 0, 7) چه می‌کند؟', ['i را بین ۰ و ۷ نگه می‌دارد', 'i را ۷ برابر می‌کند', 'i را تصادفی می‌کند'], 0, 'اگر i خارج از بازه باشد، به نزدیک‌ترین مرز برگردانده می‌شود تا از آرایه بیرون نزنیم.']
  ]
};
let qs = store.get('quiz', {});
document.querySelectorAll('[data-quiz]').forEach(box => {
  const id = box.dataset.quiz, list = QUIZ[id];
  box.innerHTML = '<h3>آزمونک</h3>' + list.map(([q, o], i) => '<div class="q" data-i="' + i + '"><p>' + fa(i + 1) + '. ' + esc(q) + '</p><div class="opts">' + o.map((t, j) => '<button type="button" data-j="' + j + '">' + esc(t) + '</button>').join('') + '</div><div class="why"></div></div>').join('') + '<p class="score"></p><button type="button" class="btn line reset">از نو</button>';
  const score = () => {
    const a = qs[id] || {}; const n = Object.keys(a).length;
    const ok = Object.entries(a).filter(([i, j]) => list[i][2] === j).length;
    box.querySelector('.score').textContent = n ? fa(ok) + ' از ' + fa(list.length) + ' درست' + (ok === list.length ? '. عالی بود!' : n === list.length ? '. جواب‌های قرمز را دوباره بخوانید.' : '') : '';
  };
  const show = (i, j) => {
    const q = box.querySelector('.q[data-i="' + i + '"]');
    q.querySelectorAll('button').forEach(b => { const k = +b.dataset.j; b.classList.toggle('right', k === list[i][2]); b.classList.toggle('wrong', k === j && j !== list[i][2]); b.disabled = true; });
    q.querySelector('.why').textContent = (j === list[i][2] ? 'درست! ' : 'نه دقیقاً. ') + list[i][3];
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('.opts button');
    if (b) { const i = +b.closest('.q').dataset.i, j = +b.dataset.j; qs[id] = {...(qs[id] || {}), [i]: j}; store.set('quiz', qs); show(i, j); score(); return; }
    if (e.target.closest('.reset')) {
      delete qs[id]; store.set('quiz', qs);
      box.querySelectorAll('.opts button').forEach(b => { b.disabled = false; b.className = ''; });
      box.querySelectorAll('.why').forEach(w => w.textContent = ''); score();
    }
  });
  Object.entries(qs[id] || {}).forEach(([i, j]) => show(+i, j));
  score();
});

/* ---------- troubleshooter ---------- */
{
  const T = {
    s: ['مشکل از کجاست؟', [['برنامه آپلود نمی‌شود', 'up'], ['آپلود شد ولی مدار کار نمی‌کند', 'ci'], ['Serial Monitor چیز عجیبی نشان می‌دهد', 'se'], ['برد STM32 است', 'stm']]],
    up: ['آیا در منوی برد، درگاه (پورت) انتخاب شده است؟', [['نه، پورتی نمی‌بینم', 'up1'], ['بله', 'up2']]],
    up1: ['کابل را عوض کنید. بسیاری از کابل‌های USB فقط شارژ می‌کنند و سیم داده ندارند. روی ویندوز و با بردهای کپی که تراشهٔ CH340 دارند، درایور CH340 را نصب کنید.', [['از اول', 's']]],
    up2: ['آیا چیزی به پایه‌های ۰ و ۱ وصل است؟', [['بله', 'up3'], ['نه', 'up4']]],
    up3: ['پایه‌های ۰ و ۱ همان مسیر USB هستند. سیم‌هایشان را موقع آپلود جدا کنید.', [['از اول', 's']]],
    up4: ['نوع برد درست انتخاب شده؟ Serial Monitor پورت را اشغال نکرده؟ برد را از USB جدا و وصل کنید و دکمهٔ ریست را یک بار بزنید. اگر پیام خطا قرمز است، اولین خط آن را با دقت بخوانید؛ معمولاً شمارهٔ خط اشتباه را می‌گوید.', [['از اول', 's']]],
    ci: ['ساده‌ترین قسمت را جدا کنید. مثال چشمک‌زن روی LED برد کار می‌کند؟', [['نه', 'up4'], ['بله', 'ci2']]],
    ci2: ['اشتباه‌های رایج را یکی‌یکی چک کنید:', [['LED برعکس است؟ پایهٔ بلند به سمت پایهٔ آردوینو', 'ci3'], ['همه چیز درست به نظر می‌رسد', 'ci4']]],
    ci3: ['LED را برگردانید. آسیبی ندیده است.', [['از اول', 's']]],
    ci4: ['GND آردوینو به خط آبی بردبورد وصل است؟ شمارهٔ پایه در کد با سیم‌کشی یکی است؟ pinMode را نوشته‌اید؟ دو پایهٔ قطعه در یک ستون پنج‌تایی نیستند؟ خط تغذیهٔ بردبورد وسطش قطع نیست؟', [['از اول', 's']]],
    se: ['حروف درهم و نامفهوم می‌بینید؟', [['بله', 'se1'], ['چیزی نمی‌بینم', 'se2']]],
    se1: ['سرعت پایین Serial Monitor باید با عدد Serial.begin() یکی باشد؛ مثلاً 9600 یا 115200.', [['از اول', 's']]],
    se2: ['Serial.begin() را در setup نوشته‌اید؟ پورت درست انتخاب شده؟ برد را ریست کنید تا پیام‌های اول دوباره بیایند.', [['از اول', 's']]],
    stm: ['چه مشکلی؟', [['آپلود خطا می‌دهد', 'stm1'], ['ورودی آنالوگ عجیب است', 'stm2']]],
    stm1: ['STM32CubeProgrammer نصب است؟ Upload method روی SWD است؟ اگر کار نکرد، روش Mass Storage را امتحان کنید. LED COM باید روشن باشد؛ اگر چشمک قرمز می‌زند، کابل یا درایور ST-LINK را چک کنید.', [['از اول', 's']]],
    stm2: ['حسگر را به 3V3 وصل کرده‌اید نه 5V؟ بعد از analogReadResolution(12) فرمول ولتاژ را با ۴۰۹۵ و ۳٫۳ نوشته‌اید؟', [['از اول', 's']]]
  };
  const go = k => {
    const [q, opts] = T[k];
    $('tr').innerHTML = '<p style="font-weight:600">' + esc(q) + '</p><div class="row">' + opts.map(([t, n]) => '<button type="button" class="btn ' + (n === 's' ? 'line' : 'teal') + '" data-n="' + n + '">' + esc(t) + '</button>').join('') + '</div>';
  };
  $('tr').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) go(b.dataset.n); });
  go('s');
}

/* ---------- glossary + credits ---------- */
{
  const G = [['میکروکنترلر', 'کامپیوتر کوچک در یک تراشه، با پردازنده، حافظه و پایه‌های ورودی و خروجی'], ['اسکچ', 'اسم برنامه در دنیای آردوینو'], ['GND', 'زمین؛ مرجع صفر ولت مدار'], ['ولتاژ', 'فشار الکتریکی، با واحد ولت'], ['جریان', 'مقدار بار عبوری در ثانیه، با واحد آمپر'], ['مقاومت', 'مخالفت با عبور جریان، با واحد اهم'], ['بالاکش (Pull-up)', 'مقاومتی که پایه را در حالت عادی HIGH نگه می‌دارد'], ['ADC', 'مبدل آنالوگ به دیجیتال؛ ولتاژ را به عدد تبدیل می‌کند'], ['PWM', 'روشن و خاموش کردن سریع برای ساختن مقدار میانگین'], ['چرخهٔ کار', 'درصد زمانی که سیگنال PWM روشن است'], ['وقفه', 'رویدادی سخت‌افزاری که اجرای عادی را برای اجرای یک تابع کوتاه قطع می‌کند'], ['رجیستر', 'خانهٔ حافظهٔ مخصوصی که بخشی از سخت‌افزار را کنترل می‌کند'], ['HAL', 'کتابخانهٔ لایهٔ انتزاع سخت‌افزار شرکت ST'], ['GPIO', 'پایهٔ ورودی و خروجی همه‌منظوره'], ['دیباگر', 'ابزاری برای توقف برنامه و دیدن داخل آن هنگام اجرا']];
  $('gloss').innerHTML = G.map(([a, b]) => '<tr><td><b>' + esc(a) + '</b></td><td>' + esc(b) + '</td></tr>').join('');
  const C = [
    ['آردوینو Uno R3، کیت استارتر، قطعات جداشده از عکس کیت و GIGA R1', 'Arduino', 'CC BY-SA 4.0', 'https://github.com/arduino/docs-content'],
    ['STM32 Nucleo-F401RE', 'Ordercrazy', 'CC0', 'https://commons.wikimedia.org/wiki/File:Embedded_World_2016,_STM_Nucleo_401.jpg'],
    ['برد Blue Pill با STM32F103C8T6', 'Popolon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Core_Learning_Board_module_Arduino_STM32_F103_C8T6.jpg'],
    ['STM32F429I-DISC1', '沈澄心', 'CC0', 'https://commons.wikimedia.org/wiki/File:STM32F429I-DISC1_front.jpg'],
    ['سروو SG90', 'AnasBHX', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Servo_Motor.jpg'],
    ['بردبورد ۴۰۰ سوراخه', 'oomlout', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg'],
    ['سیم‌های جامپر', 'oomlout', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:A_few_Jumper_Wires.jpg'],
    ['اتصالات داخلی بردبورد', 'Chuck', 'مالکیت عمومی', 'https://commons.wikimedia.org/wiki/File:BreadBoard_Internal.jpg'],
    ['مقاومت‌های نوری GL5528', 'Retired electrician', 'CC0', 'https://commons.wikimedia.org/wiki/File:GL5528_photoresistors_01.jpg']
  ];
  $('credits').innerHTML = C.map(([t, a, l, u]) => '<li>' + esc(t) + ': ' + esc(a) + '، ' + esc(l) + '، <a href="' + esc(u) + '">منبع</a></li>').join('');
}

/* ---------- keep typed/slider state across reloads ---------- */
{
  const ids = ['blinkCode', 'ohmV', 'ohmC', 'ohmI', 'adcK', 'pwmS'];
  const h = window.claude && window.claude.hot;
  const apply = d => {
    if (!d || !d.v) return;
    ids.forEach(i => { if (d.v[i] != null && $(i)) { $(i).value = d.v[i]; $(i).dispatchEvent(new Event('input')); } });
  };
  if (h) {
    h.snapshot(() => ({v: Object.fromEntries(ids.map(i => [i, $(i).value]))}));
    if (h.ready) h.ready(apply); else apply(h.data);
  }
}
}

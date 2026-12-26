{
const $ = id => document.getElementById(id);
const START = { home: 'TRY', host: 'EUR', cost: 12000, spare: 10, months: 10, share: 50, interest: 0, fee: 0, swap: 0, extra: 0, prepay: false, start: '2021-9', lang: 'en' };
const HOSTS = 'EUR USD GBP CAD AUD NZD CHF SEK NOK DKK PLN CZK HUF RON JPY KRW CNY TWD SGD HKD MYR TRY'.split(' ');
// Known falls against the dollar: currency and first month. Used by the crash test.
const CRASHES = [['EGP', '2024-3'], ['TRY', '2021-9'], ['PLN', '2008-10'], ['GBP', '2008-8'], ['ZAR', '2001-8']];
const { TARGET, NONE } = Calc;
let S = { ...START };

// ---------- words ----------
const EN = {};
document.querySelectorAll('[data-t]').forEach(e => EN[e.dataset.t] = e.innerHTML);

const ru = () => S.lang === 'ru';
const plural = (n, one, few, many) => ({ one, few }[new Intl.PluralRules('ru').select(n)] || many);
const num = (v, o) => new Intl.NumberFormat(S.lang, o).format(v);
const cash = (v, c) => num(v, { style: 'currency', currency: c, maximumFractionDigits: 0, currencyDisplay: 'narrowSymbol' });
const rate = v => num(v, { maximumSignificantDigits: 4 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const name = c => { try { return cap(new Intl.DisplayNames(S.lang, { type: 'currency' }).of(c)); } catch { return c; } };
const monthName = i => cap(new Intl.DateTimeFormat(S.lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(1999, i, 1)).replace(' г.', ''));
const yearOf = i => 1999 + Math.floor(i / 12);

const index = text => { const [y, m] = text.split('-').map(Number); return (y - 1999) * 12 + m - 1; };

// ---------- the calculation (calc.js does the work) ----------
const plan = () => ({ home: S.home, host: S.host, months: S.months, share: S.share, interest: S.interest, fee: S.fee, spare: S.spare });
const change = () => ({ swap: S.swap, extra: S.extra, prepay: S.prepay });
const play = (start, c) => Calc.play(RATES, plan(), c, start);
const priceAt = (home, host, i) => Calc.price(RATES, home, host, i);
// The search is the slow part, so its answer is kept until the plan itself changes.
let advice = {};
const advise = list => {
  const key = JSON.stringify(plan());
  if (advice.key !== key) advice = {
    key, swap: Calc.smallest(RATES, plan(), 'swap', 5, list), extra: Calc.smallest(RATES, plan(), 'extra', 1, list),
    prepay: Calc.chance(RATES, plan(), { ...NONE, prepay: true }, list)
  };
  return advice;
};

// ---------- drawing ----------
// Two pictures of the same past starts. On the first screen they stand in order, from the hardest to the easiest, and the
// height of a beam is the money left at the end. By the sliders every start is a dot, and the dots cross the line when the plan changes.
// Blue means the money lasted, warm that it ran out, white that a change saved it.
const canvas = $('threads'), strip = $('strip'), view = $('view'), pole = $('pole'), still = matchMedia('(prefers-reduced-motion: reduce)');
let starts = [], runs = [], before = [], order = [], tall = [], dots = [], sel = 0, frame = 0, busy = false, geo = {}, scale = { hi: 1, lo: -1 };
// Motion only where it is welcome. `seen` runs once, when a part of the page comes into view.
const lively = !still.matches && 'IntersectionObserver' in self;
document.documentElement.classList.toggle('anim', lively);
const seen = (e, part, go) => {
  if (!lively) return;
  const o = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)) { o.disconnect(); e.classList.add('on'); go?.(); } }, { threshold: part });
  o.observe(e);
};
let poured = !lively, pouring = 0, heat = [];
const PAD = 14;                                             // free space at both ends of the beams, same as in style.css
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = x => 1 - (1 - x) ** 3, glide = x => x * x * (3 - 2 * x);
const fit = (c, w = c.clientWidth, h = c.clientHeight) => {
  const d = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h);
  return [g, w, h];
};
// Colours come from theme.css.
const theme = Object.fromEntries(['ink', 'soft', 'deep', 'beam', 'frost', 'warm', 'saved'].map(n => [n, getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim()]));
const token = n => theme[n];
const LIGHT = { ok: 'beam', out: 'warm', saved: 'saved' };
const blend = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([at, c]) => q.addColorStop(at, token(c) || c)); return q; };
const paint = (g, colour, alpha, width) => { g.globalAlpha = alpha; g.strokeStyle = g.fillStyle = token(colour); if (width) g.lineWidth = width; };
const spot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const write = (g, text, x, y, align = 'left', colour = 'ink') => { g.font = `500 14px ${getComputedStyle(document.body).fontFamily}`; paint(g, colour, 1); g.textAlign = align; g.fillText(text, x, y); };
const kind = i => !runs[i].ok ? 'out' : before[i].ok ? 'ok' : 'saved';
const endOf = r => r.left[S.months];
const inView = c => { const b = c.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; };
const share = (list, p) => list.length ? list.sort((a, b) => a - b)[Math.floor((list.length - 1) * p)] : 0;

// The beams stand on the line where the pole ends.
const ground = () => pole.getBoundingClientRect().bottom - strip.getBoundingClientRect().top;
// On a wide screen the words stand over the left beams. For every line of text: the last beam under it and the height it may have.
const roof = () => {
  const box = strip.getBoundingClientRect(), line = ground(), n = runs.length, words = document.createRange();
  return [...document.querySelectorAll('.say > *')].flatMap(e => { words.selectNodeContents(e); return [...words.getClientRects()]; })
    .filter(r => r.width).map(r => [clamp(Math.floor((r.right + 16 - box.left - PAD) / (box.width - PAD * 2) * n), 0, n - 1), line - (r.bottom - box.top) - 20]);
};
const heights = () => {
  const all = [...before, ...runs].map(endOf), small = innerWidth < 900, H = small ? pole.getBoundingClientRect().bottom - $('sky').getBoundingClientRect().top - 10 : ground() - 92, D = small ? 30 : 40;
  const up = Math.max(.02, share(all.filter(v => v > 0), .97)), down = Math.max(.02, ...all.map(v => -v));
  const part = i => Math.min(1, endOf(runs[i]) / up);
  let curve = .8, most = 1;
  if (!small) for (const [k, room] of roof()) {
    if (!runs[order[k]].ok) continue;
    const t = part(order[k]), want = clamp((room - 6) / (H - 6), .02, 1);
    // A steeper curve keeps the right side tall. When nearly all beams are equal it cannot help, so the whole picture gets lower.
    if (t < 1) curve = Math.max(curve, Math.min(2.6, Math.log(want) / Math.log(t)));
    most = Math.min(most, want / t ** 2.6);
  }
  return order.map(i => runs[i].ok ? 6 + (H - 6) * most * part(i) ** curve : -5 - (D - 5) * -endOf(runs[i]) / down);
};
// A small copy of the picture stretched back over it gives a faint air of light around the beams.
const tiny = document.createElement('canvas');
const air = (g, from, w, h, power) => {
  tiny.width = Math.ceil(w / 24); tiny.height = Math.ceil(h / 24);
  const q = tiny.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(from, 0, 0, tiny.width, tiny.height);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = power; g.imageSmoothingQuality = 'high'; g.drawImage(tiny, 0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
};
const drawBeams = () => {
  const [g, w, h] = fit(strip), n = tall.length; if (!w || !n) return;
  const line = ground(), gap = (w - PAD * 2) / n, wide = Math.max(.8, Math.min(6, gap * .44)), bar = (k, y, long) => { g.beginPath(); g.roundRect(PAD + gap * (k + .5) - wide / 2, y, wide, long, wide / 2); g.fill(); };
  tall.forEach((v, k) => {
    if (v < 1) return;
    g.fillStyle = blend(g, 0, line, 0, line - v, kind(order[k]) === 'saved' ? [[0, 'saved'], [.7, 'saved'], [1, 'frost']] : [[0, 'saved'], [.16, 'frost'], [.5, 'beam'], [1, 'deep']]);
    bar(k, line - v, v);
  });
  air(g, strip, w, h, .4);
  g.fillStyle = token('warm');
  tall.forEach((v, k) => { if (v < -1) bar(k, line + 7, -v); });
  g.fillStyle = token('saved');
  heat.forEach((q, k) => { const v = tall[k]; if (q > .02 && Math.abs(v) >= 1) { g.globalAlpha = q; v > 0 ? bar(k, line - v, v) : bar(k, line + 7, -v); } });
  g.globalAlpha = 1;
};
// The beams the hand has just passed stay lit for a moment, like keys.
let cooling = 0;
const light = (from, to) => {
  if (!lively) return;
  for (let k = Math.min(from, to); k <= Math.max(from, to); k++) heat[k] = 1;
  if (cooling) return;
  let was = performance.now();
  const cool = t => {
    const fade = Math.exp(-(t - was) / 260); was = t; let hot = false;
    heat.forEach((q, k) => { heat[k] = q * fade; if (heat[k] > .02) hot = true; });
    if (!hot) heat = [];
    if (!busy) drawBeams();
    cooling = hot ? requestAnimationFrame(cool) : 0;
  };
  cooling = requestAnimationFrame(cool);
};

// Every start gets a place for its dot: across by the money left at the end, up by how many are there already. A pile that grows too
// high spills over to its neighbours, but never over the line.
const place = () => {
  const w = canvas.clientWidth, h = canvas.clientHeight, side = w < 600 ? 18 : 6, pitch = clamp(w / 44, 7.6, 19), cols = Math.floor((w - side * 2) / pitch), base = h - 86;
  const unit = (scale.hi - scale.lo) / cols, mid = Math.round(-scale.lo / unit), rows = new Array(cols).fill(0), out = [];
  for (const i of order) {
    const ok = runs[i].ok, a = ok ? mid : 0, b = ok ? cols - 1 : mid - 1, want = clamp(mid + Math.floor(endOf(runs[i]) / unit), a, b);
    let best = want, cost = 1e9;
    for (let c = a; c <= b; c++) { const q = rows[c] + 3 * Math.abs(c - want); if (q < cost) { cost = q; best = c; } }
    out[i] = [side + pitch * (best + .5), base - pitch * (rows[best]++ + .5)];
  }
  geo = { base, pitch, zero: side + pitch * mid };
  $('fall').style.setProperty('--zero', geo.zero + 'px');
  return out;
};
const draw = (list = dots) => {
  if (pouring && list === dots) return;
  const [g, w, h] = fit(canvas); if (!w || !dots.length) return;
  if (!poured) list = [];
  const { base, pitch, zero } = geo, r = pitch * .37, blue = blend(g, 0, base, 0, base - pitch * 15, [[0, '#a9d3ff'], [.4, 'beam'], [1, '#234fff']]);
  g.fillStyle = blend(g, 0, 0, 0, h, [[.12, '#fff0'], [.5, '#ffffffcc'], [1, '#ffffffcc']]); g.fillRect(zero - .5, 0, 1, h);
  list.forEach((d, i) => { if (!d) return; const [x, y] = d; if (pouring) g.globalAlpha = clamp((y - 40) / 130); g.fillStyle = x < zero ? token('warm') : kind(i) === 'saved' ? token('saved') : blue; spot(g, x, y, r); });
  g.globalAlpha = 1; if (pouring || !list[sel]) return;
  const [x, y] = list[sel]; paint(g, 'saved', 1, 2); g.beginPath(); g.arc(x, y, r + 4.5, 0, 7); g.stroke();
};
// The two big numbers count the dots on both sides of the line, also while the dots are on their way.
const tally = list => {
  const b = $('now').querySelectorAll('b'), bad = list.filter(d => d[0] < geo.zero).length;
  if (b.length === 2) { b[0].textContent = bad; b[1].textContent = list.length - bad; }
};
const hush = on => $('now').toggleAttribute('aria-busy', on) && $('now').setAttribute('aria-busy', 'true');
// The dots drop into their piles like coins, the lowest first, each with one small bounce.
const drop = q => { if (q < .66) return (q / .66) ** 2; const u = (q - .66) / .34; return 1 - .16 * u * (1 - u); };
const pour = () => {
  poured = true; cancelAnimationFrame(pouring); pouring = 0;
  if (!dots.length) return;
  if (busy) dots = place();
  const goal = dots, wait = goal.map(([, y]) => (geo.base - y) / geo.pitch * 52 + Math.random() * 320);
  let t0 = 0; hush(true);
  const tick = t => {
    t0 ||= t; let rest = false; const landed = [];
    const list = goal.map((d, i) => {
      const q = (t - t0 - wait[i]) / 640; if (q < 1) rest = true; if (q >= .66) landed.push(d);
      return q > 0 ? [d[0], -14 + (d[1] + 14) * drop(Math.min(1, q))] : null;
    });
    if (rest) { draw(list); tally(landed); pouring = requestAnimationFrame(tick); }
    else { pouring = 0; dots = place(); draw(); tally(dots); hush(false); }
  };
  pouring = requestAnimationFrame(tick);
};
// The first time, and for a new pair of currencies, the beams rise one after another. After that everything moves from old to new.
const move = () => {
  cancelAnimationFrame(frame); busy = false; heat = [];
  if (pouring) { cancelAnimationFrame(pouring); pouring = 0; }
  hush(false);
  const high = heights(), goal = place(), was = tall, old = dots, n = high.length, sweep = was.length !== n;
  if (still.matches || document.hidden) { tall = high; dots = goal; drawBeams(); draw(); return; }
  const rank = []; order.forEach((i, k) => rank[i] = k / n);
  if (sweep) { dots = goal; if (poured && inView(canvas)) pour(); else draw(); } else hush(true);
  const t0 = performance.now(); busy = true;
  const tick = t => {
    const p = clamp((t - t0) / (sweep ? 1400 : 900)), last = p === 1;
    tall = last ? heights() : high.map((v, k) => sweep ? v * ease(clamp((p * 1.5 - k / n) / .5)) : was[k] + (v - was[k]) * ease(p));
    if (!sweep && !pouring) dots = last ? place() : goal.map(([x, y], i) => {
      const [a, b] = old[i], q = glide(clamp(p * 1.4 - .4 * rank[i]));
      return [a + (x - a) * q, b + (y - b) * q - Math.sin(Math.PI * q) * Math.min(36, Math.abs(x - a) * .2)];
    });
    if (last || inView(strip)) drawBeams();
    if (!sweep && !pouring) { if (last || inView(canvas)) draw(); tally(dots); }
    if (last) { busy = false; mark(); if (!sweep && !pouring) hush(false); } else frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
};
// The pole on the first screen points at the chosen beam.
const mark = () => {
  const k = order.indexOf(sel), n = order.length, at = (k + .5) / n;
  view.style.setProperty('--x', at); view.style.setProperty('--h', Math.max(0, tall[k] || 0) + 'px'); view.classList.toggle('flip', at > .5); $('pick').value = k;
};

// Three small pictures for "How it works", drawn from the numbers in the form.
const drawHow = () => {
  if (!runs.length) return;
  const first = Math.max(RATES[S.home].s, RATES[S.host].s), last = Calc.lastMonth(RATES, S.home, S.host);
  { // 1. what the study currency cost, month by month
    const [g, w, h] = fit($('how1')), list = []; for (let i = first; i <= last; i++) { const p = priceAt(S.home, S.host, i); if (p) list.push(p); }
    const turn = list[0] < 1, line = turn ? list.map(p => 1 / p) : list, hi = Math.max(...line), lo = Math.min(...line);
    const x = k => 2 + (w - 10) * k / (line.length - 1), y = v => h - 34 - (h - 70) * (v - lo) / (hi - lo || 1), end = line.length - 1;
    g.lineCap = g.lineJoin = 'round'; g.lineWidth = 2.4; g.strokeStyle = blend(g, 0, 0, w, 0, [[0, 'deep'], [.6, 'beam'], [1, 'saved']]);
    g.beginPath(); line.forEach((v, k) => g[k ? 'lineTo' : 'moveTo'](x(k), y(v))); g.stroke();
    paint(g, 'saved', 1); spot(g, x(end), y(line[end]), 6);
    const say = v => `${rate(v)} ${turn ? S.host : S.home}`;
    write(g, `1 ${turn ? S.home : S.host} = ${say(line[0])}, ${yearOf(first)}`, 0, h - 6, 'left', 'soft'); write(g, say(line[end]), w, Math.max(14, Math.min(...line.filter((v, k) => x(k) > w - 90).map(y)) - 14), 'right');
  }
  { // 2. courses that start one after another
    const [g, w, h] = fit($('how2')), rows = Math.min(20, runs.length), all = last - first + 1;
    for (let j = 0; j < rows; j++) {
      const i = Math.round(j * (runs.length - 1) / Math.max(1, rows - 1)), x = 2 + (w - 4) * (starts[i] - first) / all, long = Math.max(16, (w - 4) * S.months / all), y = 4 + (h - 42) * j / Math.max(1, rows - 1);
      paint(g, LIGHT[kind(i)], 1); g.beginPath(); g.roundRect(Math.min(x, w - long - 2), y, long, 4.4, 2.2); g.fill();
    }
    write(g, yearOf(first), 0, h - 6, 'left', 'soft'); write(g, yearOf(last), w, h - 6, 'right', 'soft');
  }
  { // 3. exchanging a little more each time, until 95% of the starts are fine
    const [g, w, h] = fit($('how3')), top = Math.max(20, advise(starts).swap ?? 100), list = [];
    for (let v = 0; v <= top; v += 5) list.push([v, Calc.chance(RATES, plan(), { ...NONE, swap: v }, starts)]);
    const lo = Math.min(.9, ...list.map(p => p[1])) - .04, x = k => 16 + (w - 32) * k / (list.length - 1), y = v => 14 + (h - 60) * (1 - v) / (1 - lo), goal = list.findIndex(p => p[1] >= TARGET), skip = Math.ceil(list.length * 40 / w);
    paint(g, 'soft', .8, 1); g.setLineDash([3, 5]); g.beginPath(); g.moveTo(0, y(TARGET)); g.lineTo(w, y(TARGET)); g.stroke(); g.setLineDash([]);
    write(g, '95%', Math.abs(y(list[0][1]) - y(TARGET)) > 30 ? 0 : (x(0) + x(1)) / 2 - 14, y(TARGET) - 8, 'left', 'soft');
    list.forEach(([v, c], k) => {
      const hit = k === goal; g.globalAlpha = 1; g.fillStyle = blend(g, 0, y(c), 0, h - 26, [[0, hit ? 'saved' : 'beam'], [1, '#0a2cf000']]); g.fillRect(x(k) - 1.5, y(c), 3, h - 26 - y(c));
      paint(g, hit ? 'saved' : 'beam', 1); spot(g, x(k), y(c), hit ? 7 : 5.5);
      if (hit || !(k % skip) && Math.abs(k - goal) >= skip) write(g, v + '%', x(k), h - 6, 'center', hit ? 'ink' : 'soft');
    });
  }
};

// ---------- words on screen ----------
const tellStory = () => {
  const r = runs[sel], n = S.months, a = priceAt(S.home, S.host, r.start), b = priceAt(S.home, S.host, r.start + n), end = r.left[n] * S.cost;
  const mon = k => ru() ? `${k} ${plural(k, 'месяц', 'месяца', 'месяцев')}` : `${k} ${k === 1 ? 'month' : 'months'}`;
  const text = r.ok
    ? (ru() ? `Денег хватило на весь год, осталось ${cash(end, S.host)}.` : `The money lasted all year, with ${cash(end, S.host)} left.`)
    : (ru() ? `Денег хватило на ${mon(r.lasted)} из ${n}. До конца учёбы не хватило ${cash(-end, S.host)}.` : `The money lasted ${mon(r.lasted)} out of ${n}. ${cash(-end, S.host)} was missing by the end.`);
  const [x, y, one, two] = a >= 1 ? [S.host, S.home, a, b] : [S.home, S.host, 1 / a, 1 / b];
  const course = ru() ? `1\u00a0${x} стоил ${rate(one)}\u00a0${y} в начале и ${rate(two)}\u00a0${y} в конце.` : `1\u00a0${x} cost ${rate(one)}\u00a0${y} at the start and ${rate(two)}\u00a0${y} at the end.`;
  const html = `<b>${ru() ? 'Старт: ' : 'Start: '}${monthName(r.start).toLowerCase().replace(/^./, c => ru() ? c : c.toUpperCase())}</b><p>${text} ${course}</p>`;
  document.querySelectorAll('.story').forEach(e => e.innerHTML = html);
  mark();
  $('pick').setAttribute('aria-valuetext', `${monthName(r.start)}. ${text}`);
};
const pickThread = i => { sel = clamp(i, 0, runs.length - 1); S.start = `${yearOf(starts[sel])}-${starts[sel] % 12 + 1}`; tellStory(); draw(); };

const missing = v => ru() ? `не хватило бы ${cash(-v, S.host)}` : `${cash(-v, S.host)} short`;
const spareLeft = v => ru() ? `осталось бы ${cash(v, S.host)}` : `${cash(v, S.host)} left`;
const crashRuns = c => CRASHES.map(([code, m]) => ({ c: code, start: index(m), run: Calc.play(RATES, { ...plan(), home: code, host: 'USD' }, c, index(m)) }));
// The smallest early exchange that gets the plan through every known crash.
const crashSwap = () => { for (let v = 0; v <= 100; v += 5) if (crashRuns({ ...NONE, swap: v }).every(x => x.run.ok)) return v; return null; };
let fate = {};
const tellCrashes = list => {
  $('crashes').innerHTML = list.map(({ c, start, run }, j) => {
    const end = run.left[S.months] * S.cost, said = run.ok
      ? (ru() ? 'Денег хватило бы, ' : 'The money lasts, ') + spareLeft(end)
      : (ru() ? `Хватило бы на ${run.lasted} из ${S.months} месяцев, ` : `It lasts ${run.lasted} of ${S.months} months, `) + missing(end);
    const cells = Array.from({ length: S.months }, (_, k) => {
      const good = k < run.lasted, turned = c in fate && $('crashes').matches('.on') && good !== k < fate[c];
      return `<i class="${good ? '' : 'bad'}${turned ? ' turn' : ''}" style="--i:${k};--j:${j}"></i>`;
    }).join('');
    fate[c] = run.lasted;
    return `<li><b>${name(c)}, ${monthName(start).toLowerCase().replace(/^./, x => ru() ? x : x.toUpperCase())}</b><span class="cells" aria-hidden="true">${cells}</span><span class="${run.ok ? 'ok' : 'bad'}">${said}</span></li>`;
  }).join('');
  const v = crashSwap(), b = $('crashB');
  b.hidden = v === null || list.every(x => x.run.ok); b.dataset.v = v;
  b.textContent = ru() ? `Все пять выдержит обмен ${v}% сразу` : `Exchanging ${v}% now survives all five`;
};
const planLines = (ok, crashes) => {
  const c = S.cost, all = c * (1 + (S.spare + S.extra) / 100), last = Calc.lastMonth(RATES, S.home, S.host);
  const p = priceAt(S.home, S.host, last), t = c * S.share / 100, m = (c - t) / S.months, half = Math.floor(S.months / 2) + 1, pct = Math.round(ok / runs.length * 100);
  const when = monthName(last).toLowerCase(), worst = runs.reduce((a, b) => b.left[S.months] < a.left[S.months] ? b : a), worstEnd = worst.left[S.months] * c;
  const counted = [S.fee && (ru() ? `комиссия за обмен ${num(S.fee)}%` : `an exchange fee of ${num(S.fee)}%`), S.interest && (ru() ? `вклад ${num(S.interest)}% в год` : `savings interest of ${num(S.interest)}% a year`)].filter(Boolean);
  return ru() ? [
    `Накопить ${cash(all, S.host)}. По курсу на ${when} это ${cash(all * p, S.home)}.`,
    S.swap ? `В первый день обменять ${S.swap}% накоплений, это ${cash(all * S.swap / 100, S.host)}, и не трогать, пока не кончится остальное. Остальное менять раз в месяц.` : 'Менять деньги раз в месяц, по мере надобности.',
    !t ? '' : S.prepay ? `За учёбу заплатить всё сразу: ${cash(t, S.host)}.` : `За учёбу заплатить ${cash(t / 2, S.host)} в начале и ${cash(t / 2, S.host)} в <span class="nb">${half}-м</span> месяце.`,
    `На жизнь выходит ${cash(m, S.host)} в месяц.`,
    counted.length ? `Учтено: ${counted.join(', ')}.` : '',
    `Самый трудный прошлый старт: ${monthName(worst.start).toLowerCase()}, ${worst.ok ? spareLeft(worstEnd) : missing(worstEnd)}.`,
    `Из ${crashes.length} известных обвалов план выдержал бы ${crashes.filter(x => x.run.ok).length}.`,
    `Проверено на ${runs.length} прошлых стартах по настоящим курсам: денег хватило бы в ${pct}% случаев. Это не прогноз.`
  ].filter(Boolean) : [
    `Save ${cash(all, S.host)}. At the ${monthName(last)} rate that is ${cash(all * p, S.home)}.`,
    S.swap ? `Exchange ${S.swap}% of the savings on day one, which is ${cash(all * S.swap / 100, S.host)}, and do not touch it until the rest is spent. Exchange the rest once a month.` : 'Exchange money once a month, as you need it.',
    !t ? '' : S.prepay ? `Pay all tuition at once: ${cash(t, S.host)}.` : `Pay tuition in two parts: ${cash(t / 2, S.host)} at the start and ${cash(t / 2, S.host)} in month ${half}.`,
    `That leaves ${cash(m, S.host)} a month for living.`,
    counted.length ? `Counted in: ${counted.join(', ')}.` : '',
    `The hardest past start: ${monthName(worst.start)}, ${worst.ok ? spareLeft(worstEnd) : missing(worstEnd)}.`,
    `Of ${crashes.length} known currency crashes the plan would survive ${crashes.filter(x => x.run.ok).length}.`,
    `Checked on ${runs.length} past starts at real rates: the money would have lasted in ${pct}% of them. This is not a forecast.`
  ].filter(Boolean);
};

const update = (animate = true) => {
  const next = Calc.starts(RATES, plan());
  const same = next.length === starts.length && next[0] === starts[0];
  starts = next;
  if (!starts.length) { $('result').textContent = ru() ? 'Для этой пары валют нет общей истории курсов.' : 'These two currencies share no rate history.'; return; }
  before = starts.map(s => play(s, NONE)); runs = starts.map(s => play(s, change()));
  order = runs.map((_, i) => i).sort((a, b) => endOf(runs[a]) - endOf(runs[b]));
  const all = [...before, ...runs].map(endOf), hi = Math.max(.12, share(all, .985));
  scale = { hi, lo: Math.min(-hi * .3, share(all, .01)) };
  if (!same || !animate) { tall = []; dots = []; }
  const found = starts.indexOf(index(S.start));
  sel = found >= 0 ? found : Math.max(0, runs.findIndex(r => !r.ok));
  const ok = runs.filter(r => r.ok).length, n = runs.length;
  const few = n < 60 ? (ru() ? ` История короткая, с ${yearOf(starts[0])} года, так что это слабая проверка. Посмотри ниже проверку обвалами.` : ` The history is short, from ${yearOf(starts[0])}, so this is a weak test. See the crash test below.`) : '';
  $('result').textContent = (ru() ? `Если начать учёбу в каждом из ${n} прошлых ${plural(n, 'месяца', 'месяцев', 'месяцев')}, денег хватит в ${ok} ${plural(ok, 'случае', 'случаях', 'случаях')}.` : `Start the course in each of ${n} past months, and the money lasts in ${ok} of them.`) + few;
  $('pair').textContent = `${name(S.home)} → ${name(S.host)}, ${cash(S.cost, S.host)}, ${ru() ? 'запас' : 'spare'} ${S.spare}%.`;
  $('kSaved').hidden = !runs.some((r, i) => r.ok && !before[i].ok);
  $('pick').max = n - 1;
  move(); tellStory(); drawHow();

  const fine = before.filter(r => r.ok).length / n >= TARGET;
  const { swap: minSwap, extra: minExtra, prepay } = advise(starts), pre = Math.round(prepay * 100), stuck = minSwap === null && minExtra === null;
  $('target').textContent = fine
    ? (ru() ? 'Тут и без изменений денег хватает хотя бы в 95% случаев. Глянь ещё проверку обвалами.' : 'Here the money lasts in at least 95% of cases without any change. Look at the crash test too.')
    : stuck ? (ru() ? 'Ни одно изменение само по себе не дотягивает до 95% случаев. Попробуй сложить несколько.' : 'No single change reaches 95% of cases here. Try combining several.')
    : (ru() ? 'Вот самые маленькие изменения, с которыми денег хватает хотя бы в 95% случаев. Достаточно одного.' : 'These are the smallest changes that make the money last in at least 95% of cases. One is enough.');
  $('swap').value = S.swap; $('extra').value = S.extra; $('prepay').checked = S.prepay;
  $('swap').style.setProperty('--v', S.swap + '%'); $('extra').style.setProperty('--v', S.extra + '%');
  $('swapV').textContent = S.swap + '%'; $('extraV').textContent = '+' + cash(S.cost * S.extra / 100, S.host);
  const btn = (b, v, label) => { b.hidden = fine || v === null; b.textContent = label; b.dataset.v = v; };
  btn($('swapB'), minSwap, ru() ? `Хватит обменять ${minSwap}%` : `${minSwap}% is enough`);
  const more = cash(S.cost * (minExtra || 0) / 100, S.host);
  btn($('extraB'), minExtra, ru() ? `Хватит добавить ${more}` : `${more} more is enough`);
  $('now').innerHTML = `<span class="bad"><b>${n - ok}</b>${ru() ? 'не хватило' : 'ran out'}</span><span class="ok"><b>${ok}</b>${ru() ? 'хватило' : 'lasted'}</span>`;
  $('prepayN').textContent = ru() ? `Если сделать только это, денег хватит в ${pre}% случаев.` : `With this change alone the money lasts in ${pre}% of cases.`;
  $('reset').hidden = !(S.swap || S.extra || S.prepay);
  const crashes = crashRuns(change()); tellCrashes(crashes);
  $('sheet').innerHTML = `<h3>${name(S.home)} → ${name(S.host)}</h3>` + planLines(ok, crashes).map(l => `<p>${l}</p>`).join('');
};

// ---------- controls ----------
const bars = () => {
  const list = []; for (let y = 2015; y <= 2026; y++) list.push([y, priceAt('TRY', 'EUR', (y - 1999) * 12 + 8) * 1000]);
  const max = Math.max(...list.map(x => x[1]));
  $('bars').innerHTML = list.map(([y, v], i) => `<div class="bar" style="--v:${v / max};--i:${i}"><span>${y}</span><i></i><b>${num(Math.round(v))}</b></div>`).join('');
};
const fill = () => {
  document.documentElement.lang = S.lang;
  const words = ru() ? RU : EN;
  document.querySelectorAll('[data-t]').forEach(e => e.innerHTML = words[e.dataset.t]);
  $('lang').textContent = ru() ? 'English' : 'Русский'; $('lang').lang = ru() ? 'en' : 'ru';
  const opts = codes => codes.map(c => [c, name(c)]).sort((a, b) => a[1].localeCompare(b[1], S.lang)).map(([c, t]) => `<option value="${c}">${t}, ${c}</option>`).join('');
  $('home').innerHTML = opts(Object.keys(RATES)); $('host').innerHTML = opts(HOSTS);
  for (const k of ['home', 'host', 'cost', 'spare', 'months', 'share', 'interest', 'fee']) $(k).value = S[k];
  bars();
};
const round2 = v => { const p = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; };
$('home').onchange = e => { S.home = e.target.value; if (S.home === S.host) { S.host = S.home === 'EUR' ? 'USD' : 'EUR'; $('host').value = S.host; S.cost = round2(12000 * lastPrice(S.host)); $('cost').value = S.cost; } update(false); };
const lastPrice = c => RATES[c].v[RATES[c].v.length - 1];
$('host').onchange = e => {
  const old = S.host; S.host = e.target.value;
  if (S.home === S.host) { S.home = old; $('home').value = old; }
  S.cost = round2(S.cost / lastPrice(old) * lastPrice(S.host)); $('cost').value = S.cost; update(false);
};
const LIMITS = { cost: [1, 1e10], spare: [0, 100], months: [4, 12], share: [0, 90], interest: [0, 60], fee: [0, 20] };
for (const k in LIMITS) $(k).oninput = e => {
  const v = parseFloat(e.target.value), [lo, hi] = LIMITS[k];
  if (!(v >= lo && v <= hi)) return;
  S[k] = k === 'months' ? Math.round(v) : v; update(k !== 'months');
};
for (const k in LIMITS) $(k).onchange = e => { e.target.value = S[k]; };
// On a phone the picture is above the buttons, so bring it back into view after a tap.
const look = () => { if (innerWidth < 900) $('fall').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); };
$('swap').oninput = e => { S.swap = +e.target.value; update(); };
$('extra').oninput = e => { S.extra = +e.target.value; update(); };
$('prepay').onchange = e => { S.prepay = e.target.checked; update(); };
$('swapB').onclick = e => { Object.assign(S, NONE, { swap: +e.currentTarget.dataset.v }); update(); look(); };
$('crashB').onclick = e => { Object.assign(S, NONE, { swap: +e.currentTarget.dataset.v }); update(); };
$('extraB').onclick = e => { Object.assign(S, NONE, { extra: +e.currentTarget.dataset.v }); update(); look(); };
$('reset').onclick = () => { Object.assign(S, NONE); update(); $('swap').focus(); };
const slide = k => { light(order.indexOf(sel), k); pickThread(order[k]); };
$('pick').oninput = e => slide(+e.target.value);
$('pick').addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || e.buttons) return;
  const b = strip.getBoundingClientRect(), k = clamp(Math.floor((e.clientX - b.left - PAD) / (b.width - PAD * 2) * runs.length), 0, runs.length - 1);
  if (order[k] !== sel) slide(k);
});
$('lang').onclick = () => { S.lang = ru() ? 'en' : 'ru'; fill(); update(); if (mine) tellLetter(lastRead); letterWords(); };
// For browsers and frames that refuse the clipboard.
const copyOld = text => {
  const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select();
  let done = false; try { done = document.execCommand('copy'); } catch {} t.remove(); $('copy').focus(); return done;
};
$('copy').onclick = async e => {
  const b = e.currentTarget, text = 'Enough\n' + [...$('sheet').children].map(x => x.textContent).join('\n');
  const done = await navigator.clipboard?.writeText(text).then(() => true, () => false) || copyOld(text);
  b.textContent = done ? (ru() ? 'План скопирован' : 'Plan copied') : (ru() ? 'Не вышло, выдели текст выше' : 'Could not copy, select the text above');
  setTimeout(() => b.textContent = (ru() ? RU : EN).copy, 2500);
};
$('form').onsubmit = e => e.preventDefault();
const touch = e => {
  const box = canvas.getBoundingClientRect(), px = e.clientX - box.left, py = e.clientY - box.top;
  let best = 0, gap = 1e9;
  dots.forEach(([x, y], i) => { const d = Math.hypot(x - px, y - py); if (d < gap) { gap = d; best = i; } });
  if (best !== sel) pickThread(best);
};
// Mouse: hover picks. Finger: a tap or a sideways drag picks, and scrolling the page over the picture changes nothing.
let finger = null;
canvas.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') touch(e); else finger = { x: e.clientX, moved: false }; });
canvas.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') return touch(e);
  if (finger && (finger.moved ||= Math.abs(e.clientX - finger.x) > 8)) touch(e);
});
canvas.addEventListener('pointerup', e => { if (finger) touch(e); finger = null; });
canvas.addEventListener('pointercancel', () => finger = null);

// ---------- the letter (letter.js reads it, this part shows what was found and fills the form) ----------
const FROM_LETTER = ['host', 'cost', 'months', 'share'], GOT = { tuition: 'gT', living: 'gL', months: 'gM' };
let mine = null;                                             // the person's own numbers, to put back
let got = null, typing = false, reading = false, own = false, trouble = '';
const forget = () => { mine = null; $('filled').hidden = true; FROM_LETTER.forEach(k => $(k).classList.remove('check')); };
// Shows a letter as paragraphs, with a mark on every place a number was taken from.
const showLetter = (text, quotes = {}) => {
  const spots = Object.entries(quotes).flatMap(([k, l]) => l.map(q => ({ ...q, k }))).sort((a, b) => a.at - b.at); let n = 0;
  $('letter').replaceChildren(...[...text.matchAll(/[^\n]+(?:\n[^\n]+)*/g)].map(({ 0: part, index: from }) => {
    const p = document.createElement('p'); let at = 0;
    for (const s of spots) if (s.at - from >= at && s.end - from <= part.length) {
      const m = document.createElement('mark'); m.textContent = part.slice(s.at - from, s.end - from); m.dataset.k = s.k; m.style.setProperty('--i', n++);
      p.append(part.slice(at, s.at - from), m); at = s.end - from;
    }
    p.append(part.slice(at)); return p;
  }));
};
const SAMPLE = [...$('letter').children].map(p => p.textContent).join('\n\n');
// Where each number came from and what was done to it, in the words of the letter.
const PER = { month: ['per month', 'в месяц'], week: ['per week', 'в неделю'], semester: ['per semester', 'за семестр'], term: ['per term', 'за триместр'], year: ['per year', 'в год'], school: ['for the year', 'за год'], whole: ['in total', 'всего'] };
// The page has no plan for some currencies, and the person should hear that and not "nothing was found".
const MONEY = { RUB: ['roubles', 'рублях'], BYN: ['Belarusian roubles', 'белорусских рублях'], KZT: ['tenge', 'тенге'], UAH: ['hryvnias', 'гривнах'], UZS: ['Uzbek soums', 'узбекских сумах'], INR: ['rupees', 'рупиях'], AED: ['dirhams', 'дирхамах'], THB: ['baht', 'батах'], ILS: ['shekels', 'шекелях'], BRL: ['Brazilian reais', 'бразильских реалах'], ZAR: ['rand', 'рэндах'] };
const origin = k => {
  if (!got.quotes[k] && k !== 'months' && got.foreign) return ru() ? `В письме суммы в ${MONEY[got.foreign][1]}, учёбу в этой валюте сервис не считает. Впиши своё число.` : `The letter gives sums in ${MONEY[got.foreign][0]}, and this page cannot plan studies in that currency. Type your own number.`;
  if (!got.quotes[k]) return ru() ? 'В письме этого нет. Впиши своё число.' : 'The letter does not say. Type your own number.';
  const words = got.quotes[k].map(q => q.text.replace(/\s+/g, ' '));
  if (k === 'months') return words.join(' – ') + (got.whole > 12 ? ru() ? `. Это ${got.whole} мес., а здесь планируется один год.` : `. That is ${got.whole} months, and one year is planned here.` : '');
  const { per, times, low } = got.how[k], t = times === 1 ? '' : times > 1 ? ` × ${num(times, { maximumFractionDigits: 2 })}` : ` ÷ ${num(1 / times, { maximumFractionDigits: 2 })}`;
  return (ru() ? `«${words[0]}»` : `“${words[0]}”`) + (per ? ' ' + PER[per][+ru()] : '') + (low ? ru() ? ', взято большее' : ', the higher one' : '') + t;
};
// Touching a number shows its place in the letter.
const point = k => {
  const m = $('letter').querySelector(`mark[data-k=${k}]`); if (!m) return;
  const box = $('letter').getBoundingClientRect(), b = m.getBoundingClientRect(); if (b.top < box.top + 20 || b.bottom > box.bottom - 20) $('letter').scrollBy({ top: b.top - box.top - box.height / 3, behavior: lively ? 'smooth' : 'auto' });
  $('letter').querySelectorAll('mark').forEach(e => { e.classList.remove('look'); if (e.dataset.k === k) { e.offsetWidth; e.classList.add('look'); } });
};
for (const k in GOT) { $(GOT[k]).addEventListener('focus', () => point(k)); $(GOT[k] + 'n').onclick = () => point(k); }
const letterWords = () => {
  $('ownB').textContent = own && !typing ? (ru() ? 'Изменить текст' : 'Change the text') : typing ? (ru() ? 'Вернуть пример' : 'Back to the sample') : (ru() ? 'Вставить своё письмо' : 'Paste my own letter');
  $('own').placeholder = ru() ? 'Вставь сюда текст письма или перетащи PDF' : 'Paste the text of your letter here, or drop a PDF';
  $('letterN').textContent = trouble && trouble[+ru()];
  if (got) { for (const k in GOT) $(GOT[k] + 'n').textContent = origin(k); document.querySelectorAll('.cur').forEach(e => e.textContent = got.currency || S.host); }
};
const letterState = () => {
  $('letter').hidden = typing; $('own').hidden = !typing; $('pdfB').hidden = !typing; $('found').hidden = !got; $('readB').hidden = !!got;
  $('readB').disabled = $('ownB').disabled = $('pdfB').disabled = reading; $('letterP').hidden = !reading; $('mail').classList.toggle('busy', reading); letterWords();
};
const say2 = (en, rus) => { trouble = en ? [en, rus] : ''; $('letterN').textContent = trouble && trouble[+ru()]; };
$('ownB').onclick = () => {
  got = null; say2(); $('letter').classList.remove('on');
  if (typing) { typing = own = false; showLetter(SAMPLE); } else typing = own = true;
  letterState(); if (typing) $('own').focus();
};
$('readB').onclick = async () => {
  const text = typing ? $('own').value : SAMPLE; if (typing && text.trim().length < 40) { say2('Paste the letter first.', 'Сначала вставь письмо.'); return $('own').focus(); }
  reading = true; const bar = $('letterP'); bar.removeAttribute('value'); say2('Opening the reader', 'Открываем чтение'); letterState(); let stage = '';
  const tell = m => {
    const now = m.load ? 'load' : 'read'; bar.value = m.load ? m.load / m.of * .8 : .8 + m.step / m.of * .2; if (now === stage) return; stage = now;
    if (m.load) say2('Loading the AI, 25 MB, only this once', 'Загружаем ИИ, 25 МБ, только в первый раз'); else say2('Reading the letter', 'Читаем письмо');
  };
  try {
    const r = await readLetter(text, tell); got = r; typing = false; showLetter(r.text, r.quotes); $('letter').scrollTop = 0; say2();
    if (!r.quotes.tuition && !r.quotes.living && !r.quotes.months) {
      got = null; typing = own; const m = MONEY[r.foreign];
      if (m) say2(`The sums in this letter are in ${m[0]}, and this page cannot plan studies in that currency. It works with euros, dollars, pounds and ${HOSTS.length - 3} more, the full list is in the form at the top.`, `Суммы в этом письме в ${m[1]}, а учёбу в этой валюте сервис не считает. Он работает с евро, долларом, фунтом и ещё ${HOSTS.length - 3} валютами, весь список в форме наверху.`);
      else say2('Nothing was found. Is it an admission letter in English? You can also type the numbers into the form at the top.', 'Ничего не нашлось. Это точно письмо о зачислении на английском? Числа можно ввести и руками, в форме наверху.');
    }
    else { $('gT').value = r.tuition ?? ''; $('gL').value = r.living ?? ''; $('gM').value = r.months ? Math.max(4, r.months) : r.whole ? 12 : ''; }
  } catch { say2(location.protocol === 'file:' ? 'The reader works only when the page is opened from a website, not from a file.' : 'The reader could not start. Check the connection and try again, or type the numbers into the form at the top.',
    location.protocol === 'file:' ? 'Чтение работает, только когда страница открыта с сайта, а не из файла.' : 'Чтение не запустилось. Проверь связь и попробуй ещё раз или введи числа в форме наверху.'); }
  reading = false; letterState(); $('letter').classList.remove('on'); if (got) { $('letter').offsetWidth; $('letter').classList.add('on'); $('found').classList.toggle('late', lively); }
};
const takeFile = async f => {
  if (!f || reading) return; typing = own = true; got = null; letterState(); say2('Opening the file', 'Открываем файл');
  try { const text = f.size < 2e7 ? (await openLetter(f)).trim() : ''; $('own').value = text.slice(0, 30000); if (text.length < 40) say2('There is no text in this file, only a picture. Type the numbers into the form at the top.', 'В этом файле нет текста, только картинка. Введи числа в форме наверху.'); else say2(); }
  catch { say2('This file could not be opened. Copy the text of the letter and paste it here.', 'Файл не открылся. Скопируй текст письма и вставь сюда.'); }
};
$('pdfB').onclick = () => $('pdf').click(); $('pdf').onchange = e => { takeFile(e.target.files[0]); e.target.value = ''; };
const tray = document.querySelector('.tray.out');
tray.addEventListener('dragover', e => { e.preventDefault(); tray.classList.add('drop'); }); tray.addEventListener('dragleave', () => tray.classList.remove('drop'));
tray.addEventListener('drop', e => { e.preventDefault(); tray.classList.remove('drop'); const f = e.dataTransfer.files[0]; if (f) takeFile(f); });
// What was marked in the letter flies into the form, each to its own field.
const FIELD = { tuition: 'share', living: 'cost', months: 'months' };
const liftWords = () => !lively ? [] : [...$('letter').querySelectorAll('mark')].map((m, i, all) => {
  let b = m.getClientRects()[0]; const paper = $('letter').getBoundingClientRect(); if (b.bottom < Math.max(0, paper.top) || b.top > Math.min(innerHeight, paper.bottom)) b = $('useLetter').getBoundingClientRect();
  const chip = document.createElement('span'); chip.className = 'chip'; chip.ariaHidden = 'true'; chip.textContent = m.textContent.replace(/\s+/g, ' '); document.body.append(chip);
  const at = (x, y) => `translate(${x}px,${y}px)`, from = at(b.left, b.top), rest = at((innerWidth - chip.offsetWidth) / 2, innerHeight * .42 + (i - (all.length - 1) / 2) * 46);
  chip.style.transform = rest; chip.animate([{ transform: from }, { transform: rest }], { duration: 520, delay: i * 60, easing: 'cubic-bezier(.3,0,.1,1)', fill: 'backwards' });
  return { chip, rest, to: $(FIELD[m.dataset.k]) };
});
const landWords = async words => {
  if (!words.length) return;
  const frame = () => new Promise(requestAnimationFrame), t0 = performance.now();
  for (let calm = 0, y = -1; performance.now() - t0 < 3000 && (calm < 8 || performance.now() - t0 < 850); await frame()) { calm = scrollY === y ? calm + 1 : 0; y = scrollY; }
  words.forEach(({ chip, rest, to }, i) => {
    const b = to.getBoundingClientRect(), end = `translate(${b.left}px,${b.top + b.height / 2 - chip.offsetHeight / 2}px)`;
    chip.animate([{ transform: rest, opacity: 1 }, { opacity: 1, offset: .75 }, { transform: end, opacity: 0 }], { duration: 620, delay: i * 130, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' }).finished.finally(() => {
      chip.remove(); to.animate([{ scale: 1 }, { scale: 1.05 }, { scale: 1 }], { duration: 320, easing: 'ease-out' });
    });
  });
};
// Turns the three checked numbers into the four fields of the form.
const applyLetter = r => {
  const before = mine || { ...S }, next = { ...S, ...NONE };
  if (HOSTS.includes(r.currency)) next.host = r.currency;
  if (next.home === next.host) next.home = S.host !== next.host ? S.host : next.host === 'EUR' ? 'USD' : 'EUR';
  next.months = r.months; next.cost = Math.round(r.tuition + r.living * r.months); next.share = Math.min(LIMITS.share[1], Math.round(r.tuition / next.cost * 100));
  S = next; fill(); update(false); mine = before; tellLetter(r);
  FROM_LETTER.filter(k => S[k] !== before[k]).forEach(k => $(k).classList.add('check'));
  $('form').querySelector('details').open = true; $('filled').hidden = false;
  $('filled').scrollIntoView({ block: 'start' });
};
let lastRead = null;
const tellLetter = r => {
  lastRead = r; const life = `${S.months} × ${cash(r.living, S.host)}`;
  $('filledT').textContent = (ru() ? 'Числа из письма. ' : 'Numbers from the letter. ') + (r.tuition ? `${cash(r.tuition, S.host)} + ${life}` : life) + ` = ${cash(S.cost, S.host)}.`;
};
$('useLetter').onclick = () => {
  const r = { currency: got.currency || S.host }, wrong = Object.entries(GOT).find(([k, id]) => { const e = $(id); r[k] = Math.round(parseFloat(e.value)); return e.value === '' || !(r[k] >= +e.min) || e.max && r[k] > +e.max; });
  if (wrong) { say2(wrong[0] === 'months' ? 'Type the months of study, from 4 to 12.' : 'One number is missing. Type your own.', wrong[0] === 'months' ? 'Впиши, сколько месяцев длится учёба, от 4 до 12.' : 'Одного числа не хватает. Впиши своё.'); return $(wrong[1]).focus(); }
  say2(); const words = liftWords(); applyLetter(r); landWords(words);
};
$('undoLetter').onclick = () => { S = { ...mine, lang: S.lang }; forget(); fill(); update(false); $('cost').focus(); };
FROM_LETTER.forEach(k => $(k).addEventListener('change', e => e.target.classList.remove('check')));
seen($('fall'), .35, pour); seen($('crashes'), .25); seen($('bars'), .4);
document.querySelectorAll('.how li').forEach(e => seen(e, .4));
// The arc at the end comes up with the scroll like a sunrise.
const foot = document.querySelector('footer');
const rise = () => { const b = foot.getBoundingClientRect(); if (b.top < innerHeight) foot.style.setProperty('--rise', clamp((innerHeight - b.top) / Math.min(b.height, innerHeight)).toFixed(3)); };
if (lively) { foot.style.setProperty('--rise', 0); addEventListener('scroll', rise, { passive: true }); addEventListener('resize', rise); rise(); }
// The rim of the glass catches the light where the mouse is.
if (lively) [document.querySelector('.top'), $('form')].forEach(e => e.addEventListener('pointermove', m => {
  const b = e.getBoundingClientRect(); e.style.setProperty('--mx', m.clientX - b.left + 'px'); e.style.setProperty('--my', m.clientY - b.top + 'px');
}));

const resized = new ResizeObserver(() => { if (!runs.length) return; drawHow(); if (!busy && !pouring) { tall = heights(); dots = place(); drawBeams(); draw(); mark(); } });
const boot = saved => {
  S = { ...START, ...(saved && RATES[saved.home] && RATES[saved.host] ? saved : {}) };
  fill(); update(false); letterState(); [canvas, strip, $('how1')].forEach(e => resized.observe(e));
  document.fonts?.ready.then(() => { draw(); drawHow(); });
};
boot();
}

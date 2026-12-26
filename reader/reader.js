// Decides which sum in a letter is the tuition, which one is the cost of living, and which dates are the first and the last day.
// The model is MobileBERT trained to answer questions about a text, or to say that the text has no answer (SQuAD 2). It gives a score to
// every place in the letter. Only places where find.js has seen a sum or a date can win, so the model cannot make up a number.
// All arithmetic ("per semester" times two and so on) is done here, in plain code, and shown to the person.
(root => {
  const Find = root.Find || require('./find.js');
  const ASK = {
    tuition: ['How much is the tuition fee?', 'What is the tuition fee per year?'],
    living: ['How much are living costs per month?', 'How much does a student need per month?'],
    yearly: ['How much are living costs per year?', 'What is the cost of room and board?'],                  // asked only when no monthly sum is found
    fee: ['What is the fee for international students?', 'How much does one year of study cost?'],           // asked only when no tuition is found
    first: ['When does the course start?'],
    last: ['When does the course end?'],
    long: ['How long is the course?']
  };
  // The model is small, so plain words around a sum or a date may move its score a little: "deposit" speaks against the tuition,
  // "rent" speaks for the cost of living. Weights and limits were set on tests/letters-tune.js.
  const TUITION = /tuition|\b(?:course|programme|program|study|school|annual|overseas|international) fees?\b|price of (?:the|your|this|our)|\b(?:course|programme|program|studying|studies|degree) (?:here |itself )?costs?\b|fees? (?:for the|per) (?:year|course|semester)|fees? for (?:\w+ )?(?:overseas|international|foreign|non-EU) students/i;
  const LIVING = /\bliv(?:e|ing)\b|\brent\b|\bfood\b|\bmeals?\b|accommodation|housing|\bboard\b|expenses|maintenance|support yourself|subsistence|bank statement|(?:proof of|sufficient) funds|month of (?:your |the )?stay|at your disposal|\bbudget\b|\bspends?\b/i;
  const ASIDE = /deposit|advance|welfare|(?:student|semester|handling|entry|service|cleaning|selection) (?:fee|contribution|card)|applica|apply|entrance|\bexam|visa|permit|insurance|health|medical|\bcover\b|scholarship|discount|receive|salary|\bearn|\bgrant|award|books|supplies|student union|students. union|association|contribution|levy|caution|surcharge|instal|\btax\b|confirm|refund|tickets?\b|\bpaid (?:to date|so far|already)|already paid|\breceived\b/i;
  const ONCE = /registration|enrol|admission fee/i, YEARLY = s => /^(?:year|school)$/.test(s.period?.name);
  const COST = /\bfees?\b|\bcosts?\b|\bpay|price|charge/i, STUDY = /\bcourse|programme|program\b|\bstud(?:y|ies)\b|master|bachelor|degree|\byear|semester|school/i;
  const FIRST = /start|begin|commenc|intake|expect you|kicks? off|\bfrom\b|\bopens?\b|first (?:day|class)|academic year|period of/i, LAST = /\bends?\b|\bending\b|finish|graduat|conclu|complet|\b(?:done|over) by\b|clos|last day|\bto\b|until|wrap|[-–—]\s*$/i;
  const DEADLINE = /(?<!\b(?:done|finished|over|completed?|ready) )\bby\s*(?:\w+day,? )?$|before\s*$|deadline|\bdue\b|\bvalid\b|no later than|\blatest\b|\bpay|\benrol\b|return|register between/i;
  // "Start date: 1 September", and "from 1 September to 30 June" when the sentence is about the studies.
  const LABEL = /(?:start|begin|intake|commencement|first day|end|finish|completion|last day)[\w ]{0,24}:\s*(?:\w+day,?\s*)?$/i;
  const TIE = /^\s*,?\s*(?:to|until|till|through|up to|and|[-–—])\s*(?:the\s+)?(?:\w+day,?\s+)?(?:the\s+)?$/i, SPELL = /course|programme|program\b|\bstud(?:y|ies)\b|semester|\bterm\b|\byear\b|teach|class|lecture|exchange|\bstay\b/i;
  const OTHER = /regist|enrol|appl(?:y|ied|ication)|visa|permit|insur|holiday|vacation|\bbreak\b|exam|deadline|accept|\bpa(?:y|id)|open day|orientation|residence|lease|tenancy|\bhall\b|\brooms?\b|accommodation|housing|valid|intern/i;
  const CUE = 5, MIN = { tuition: 0, living: -5, yearly: -5, fee: -4, first: -4, last: -4, long: -2 };
  const LIMIT = 512, STEP = 340;

  // Scores for every place in `places`, one question at a time. net(ids, types) runs the model and returns { start, end }.
  const judge = async (net, tokens, text, places, asks, tick) => {
    const piece = tokens.encode(text), total = places.map(() => 0);
    for (const ask of asks) {
      const q = tokens.encode(ask), room = LIMIT - q.length - 3, best = places.map(() => -99);
      for (let a = 0; ; a += STEP) {
        const part = piece.slice(a, a + room); if (!part.length) break;
        const here = places.map(p => part.map((t, i) => t.end > p.at && t.at < p.end ? i : -1).filter(i => i >= 0));
        if (here.some(l => l.length)) {
          const ids = [tokens.CLS, ...q.map(t => t.id), tokens.SEP, ...part.map(t => t.id), tokens.SEP], off = q.length + 2;
          const { start, end } = await net(ids, ids.map((_, i) => i < off ? 0 : 1)), none = start[0] + end[0];
          here.forEach((l, k) => { if (l.length) best[k] = Math.max(best[k], Math.max(...l.map(i => start[i + off])) + Math.max(...l.map(i => end[i + off])) - none); });
        }
        if (a + room >= piece.length) break;
      }
      best.forEach((v, k) => total[k] += v / asks.length); tick?.();
    }
    return total;
  };
  const top = (scores, min) => { let b = -1; scores.forEach((v, i) => { if (v > min && (b < 0 || v > scores[b])) b = i; }); return b; };

  // Whole months, plus one when more than a week is left over: the rent for that month has to be paid too.
  const span = (a, b) => {
    const from = new Date(Date.UTC(a.y, a.m, a.d || 1)), to = new Date(Date.UTC(b.y, b.d ? b.m : b.m + 1, b.d ? b.d + 1 : 1));
    let n = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth(); const at = k => Date.UTC(a.y, a.m + k, a.d || 1);
    if (at(n) > +to) n--; return n + ((+to - at(n)) / 864e5 > 7 ? 1 : 0);
  };
  // "from 1 September to 30 June 2028": a missing year comes from the other date.
  const pair = (a, b) => {
    const ya = a.y ?? (b.y === null ? 2001 : b.m > a.m || b.m === a.m && (b.d || 31) > (a.d || 1) ? b.y : b.y - 1), yb = b.y ?? (b.m > a.m || b.m === a.m && (b.d || 31) > (a.d || 1) ? ya : ya + 1);
    return [{ ...a, y: ya }, { ...b, y: yb }];
  };
  const FREE = /\b(?:do|does|will|did) not charge (?:you )?(?:any )?tuition\b|\bfull tuition(?: fees?)? (?:waiver|scholarship)\b|\bscholarship (?:that )?covers (?:all |your |the )*(?:full |whole |entire )?tuition\b|\b(?:no|not? (?:have to |need to |required to )?pay(?: any)?|without|free of|exempt from|waive[sd]?)\s(?:\w+\s){0,2}tuition(?: fees?)?\b|\btuition(?: fees?)?[- ](?:free|(?:is|are) (?:free|waived|not charged))\b/i;

  // The words of the same sentence that belong to this place: up to the neighbouring sums or dates on both sides.
  const around = (text, p, all) => {
    const [a, b] = Find.sentence(text, p.at), from = Math.max(a, ...all.filter(o => o.end <= p.at).map(o => o.end)), to = Math.min(b, ...all.filter(o => o.at >= p.end).map(o => o.at));
    return [text.slice(from, p.at), text.slice(p.end, to)];
  };
  // The words before a sum name it ("a deposit of 500"). Only when they say nothing, the words after it count ("500 as a deposit").
  const named = (l, r) => [TUITION, LIVING, ASIDE, ONCE].some(x => x.test(l)) ? l : l + ' ' + r;
  const UNIT = s => s.period?.name === 'unit' ? -99 : 0;                                                    // "160 per credit" says nothing about a year
  const cues = {
    tuition: (l, r, s) => { const t = named(l, r); return UNIT(s) + (TUITION.test(t) ? CUE : 0) - (ASIDE.test(t) || ONCE.test(t) && !YEARLY(s) ? CUE : 0) - (LIVING.test(t) ? CUE : 0); },
    living: (l, r, s) => { const t = named(l, r); return UNIT(s) + (LIVING.test(l + ' ' + r) ? CUE : ASIDE.test(t) || ONCE.test(t) ? -CUE : 0) - (TUITION.test(t) ? CUE : 0) + (/month|week/.test(s.period?.name) ? CUE : 0); },
    fee: (l, r, s) => { const t = named(l, r); return LIVING.test(l + ' ' + r) || !COST.test(t) || !(STUDY.test(t) || TUITION.test(t) || YEARLY(s)) ? -99 : cues.tuition(l, r, s) + CUE + (YEARLY(s) ? 2 * CUE : 0); },
    yearly: (l, r, s) => /month|week/.test(s.period?.name) ? -99 : cues.living(l, r, s),
    first: (l, r) => (FIRST.test(l) ? CUE : 0) + (LABEL.test(l) ? 2 * CUE : 0) - (DEADLINE.test(l) ? 2 * CUE : 0),
    last: (l, r) => (LAST.test(l) ? CUE : 0) + (LABEL.test(l) ? 2 * CUE : 0) - (DEADLINE.test(l) ? 2 * CUE : 0)
  };

  // Text copied from a PDF is broken into short lines. This puts sentences back together, and a label next to its sum.
  const tidy = raw => {
    const lines = raw.replace(/\r\n?/g, '\n').replace(/[\t\u00a0\u202f ]+/g, ' ').split('\n').map(l => l.trim()), out = []; let last = '';
    for (const l of lines) {
      const broken = last && l && !/[.!?:;]$/.test(last) && !/^[-•*–·]/.test(l) && !/^[^.,]{1,40}:/.test(l);
      const wrapped = broken && (last.length >= 42 && /^[a-z0-9(€£$¥]/.test(l) || last.length >= 58), sum = Find.sums(l)[0], label = broken && sum && sum.at === 0 && l.length - sum.end < 16 && last.length < 60 && !Find.sums(last).length;
      if (broken && /[a-z]-$/.test(last) && /^[a-z]/.test(l)) out[out.length - 1] = last.slice(0, -1) + l;
      else if (wrapped || label) out[out.length - 1] = last + ' ' + l; else out.push(l);
      last = l ? out[out.length - 1] : ''; if (wrapped || label) last = l.length < 42 && !/[.!?:;]$/.test(l) && wrapped ? '' : last;
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  };

  // reads text and returns { currency, tuition, living, months, whole, quotes, how }. Anything the letter does not say is null.
  // euros(value, currency) says how much a sum is in euros, it is used only for sums without "per month" or "per year".
  const read = async (text, { net, tokens, euros = v => v, tick }) => {
    const sums = Find.sums(text), dates = Find.dates(text), lengths = Find.lengths(text), quotes = {}, how = {}, out = { currency: null, tuition: null, living: null, months: null, whole: null, foreign: sums.length ? null : Find.foreign(text), quotes, how }, score = {};
    const quote = ({ at, end }) => ({ at, end, text: text.slice(at, end) });
    const ask = async (key, places) => {
      const v = places.length ? await judge(net, tokens, text, places, ASK[key], tick) : (ASK[key].forEach(() => tick?.()), []);
      score[key] = v.map((x, i) => x + (cues[key] ? cues[key](...around(text, places[i], places), places[i]) : 0));
    };
    await ask('tuition', sums); await ask('living', sums); await ask('first', dates); await ask('last', dates); await ask('long', lengths);

    // Dates: the best pair where the end comes 2 to 72 months after the start. One date the model is sure of may help a weaker one.
    let best = null;
    const tied = (i, j) => {
      const gap = j === i + 1 && text.slice(dates[i].end, dates[j].at).match(TIE); if (!gap) return false;
      const [a, b] = Find.sentence(text, dates[i].at), words = text.slice(a, b); return SPELL.test(words) && !OTHER.test(words) && (!/and/i.test(gap[0]) || /between\s+(?:\w+day,?\s+)?$/i.test(text.slice(a, dates[i].at)));
    };
    dates.forEach((a, i) => dates.forEach((b, j) => {
      const [x, y] = pair(a, b), n = i === j ? 0 : span(x, y), f = score.first[i], e = score.last[j], tie = tied(i, j), s = f + e + (tie ? 4 * CUE : 0);
      if (n >= 2 && n <= 72 && (tie || f > MIN.first && e > MIN.last || Math.min(f, e) > 2 * MIN.first && f + e > 0) && (!best || s > best.s)) best = { s, n, a, b };
    }));
    score.long = score.long.map((v, i) => v + (lengths[i].sure ? 2 * CUE : 0));
    const l = best ? -1 : top(score.long, MIN.long);
    if (best) { out.whole = best.n; quotes.months = [best.a, best.b].map(quote); } else if (l >= 0) { out.whole = lengths[l].months; quotes.months = [quote(lengths[l])]; }
    if (out.whole && out.whole <= 12) out.months = out.whole;
    const months = Math.min(12, out.whole || 10);

    // An exchange of five months is one semester, a course of nine or more has two.
    // Sums: tuition and living are chosen together, so one sum is never both. -1 means "the letter does not say it".
    // What a sum means for a year of study and for a month of life. Tickets and cards for a few euros are neither.
    const years = Math.max(1, Math.ceil((out.whole || 12) / 12)), part = n => Math.min(n, Math.max(1, Math.round(months * n / 10))), half = part(2), terms = part(Find.terms(text)), perYear = s => { const per = s.period?.name || null; if (s.parts) return { per: null, times: s.parts }; return { per, times: { semester: half, term: terms, month: months, week: Math.round(months * 52 / 12) }[per] || (per === 'whole' ? 1 / years : 1) }; };
    const perMonth = s => { const per = s.period?.name || (euros(s.value, s.currency) > 3500 ? 'school' : 'month'); return { per, times: { month: 1, week: 52 / 12, semester: half / months, term: terms / months, year: 1 / 12, school: 1 / months, whole: 1 / months }[per] }; };
    const tiny = [perYear, perMonth].map(f => sums.map(s => euros(s.value * f(s).times, s.currency) < 90));
    const choose = min => {
      let win = { s: 0, t: -1, l: -1 };
      for (let t = -1; t < sums.length; t++) for (let v = -1; v < sums.length; v++) {
        const a = t < 0 ? 0 : score.tuition[t] - MIN.tuition, b = v < 0 ? 0 : score.living[v] - min;
        if (a < 0 || b < 0 || t >= 0 && tiny[0][t] || v >= 0 && tiny[1][v] || t >= 0 && (t === v || v >= 0 && sums[t].currency !== sums[v].currency)) continue;
        if (a + b > win.s) win = { s: a + b, t, l: v };
      }
      return win;
    };
    let win = choose(MIN.living);
    let min = MIN.living;
    if (win.l < 0 && sums.length > 1) { const next = win; await ask('yearly', sums); const once = score.living; score.living = score.yearly; win = choose(min = MIN.yearly); if (win.l < 0) { score.living = once; min = MIN.living; win = next; } }
    // "You do not have to pay tuition, but there is a semester fee of 650": then a sum counts only if its own sentence speaks of tuition and is another one.
    const free = text.match(FREE), said = win.t >= 0 && around(text, sums[win.t], sums), apart = free && win.t >= 0 && Find.sentence(text, free.index)[0] !== Find.sentence(text, sums[win.t].at)[0];
    if (free && win.t >= 0 && !(apart && TUITION.test(said.join(' ')))) { score.tuition = score.tuition.map(() => -99); win = choose(min); }
    if (!free && win.t < 0 && sums.length) { const once = score.tuition; await ask('fee', sums); score.tuition = score.fee.map(v => v - MIN.fee); const next = choose(min); if (next.t >= 0) win = next; else score.tuition = once; }
    const take = (key, i, f) => { const s = sums[i], { per, times } = f(s); out[key] = Math.round(s.value * times); out.currency ||= s.currency; quotes[key] = [quote(s)]; how[key] = { value: s.value, per, times, low: s.low }; };
    if (win.t >= 0) take('tuition', win.t, perYear); else if (free) { out.tuition = 0; quotes.tuition = [quote({ at: free.index, end: free.index + free[0].length })]; how.tuition = { value: 0, per: null, times: 1 }; }
    if (win.l >= 0) take('living', win.l, perMonth);
    return { ...out, seen: { sums, dates, lengths, score } };
  };
  const steps = ['tuition', 'living', 'first', 'last', 'long'].reduce((n, k) => n + ASK[k].length, 0);
  root.Reader = { read, tidy, span, steps };
  if (typeof module !== 'undefined') module.exports = root.Reader;
})(typeof self !== 'undefined' ? self : {});

// Finds every sum, date and length of time in a letter. There is no AI in this file: it only says "at this place stands
// 7,200 euros, for a year". Which of the sums is the tuition is decided by the model, see reader.js.
(root => {
  const COUNT = 'one two three four five six seven eight nine ten eleven twelve'.split(' ');

  // ---------- sums ----------
  // Codes and signs may stand on either side of the number, words only after it.
  const CODES = {
    'US$': 'USD', USD: 'USD', 'CA$': 'CAD', 'C$': 'CAD', 'CDN$': 'CAD', CAD: 'CAD', 'AU$': 'AUD', 'A$': 'AUD', AUD: 'AUD', 'NZ$': 'NZD', NZD: 'NZD',
    'S$': 'SGD', SGD: 'SGD', 'HK$': 'HKD', HKD: 'HKD', 'NT$': 'TWD', NTD: 'TWD', TWD: 'TWD', $: '$', '€': 'EUR', EUR: 'EUR', '£': 'GBP', GBP: 'GBP',
    'CN¥': 'CNY', CNY: 'CNY', RMB: 'CNY', JPY: 'JPY', '¥': '¥', '₩': 'KRW', KRW: 'KRW', CHF: 'CHF', SFr: 'CHF', SEK: 'SEK', NOK: 'NOK', DKK: 'DKK', kr: 'kr',
    PLN: 'PLN', 'zł': 'PLN', CZK: 'CZK', 'Kč': 'CZK', HUF: 'HUF', Ft: 'HUF', RON: 'RON', RM: 'MYR', MYR: 'MYR', '₺': 'TRY', TRY: 'TRY', TL: 'TRY'
  };
  const WORDS = [
    [/^canadian dollars?$/, 'CAD'], [/^australian dollars?$/, 'AUD'], [/^new zealand dollars?$/, 'NZD'], [/^singapore dollars?$/, 'SGD'], [/^hong kong dollars?$/, 'HKD'],
    [/^(new )?taiwan dollars?$/, 'TWD'], [/^(us|u\.s\.|american) dollars?$/, 'USD'], [/^dollars?$/, '$'], [/^euros?$/, 'EUR'], [/^pounds?( sterling)?$/, 'GBP'], [/^(japanese )?yen$/, 'JPY'],
    [/^(chinese )?yuan$|^renminbi$/, 'CNY'], [/^(korean )?won$/, 'KRW'], [/^(swiss )?francs?$/, 'CHF'], [/^swedish (kron(a|or)|crowns?)$/, 'SEK'], [/^norwegian (krone|kroner|crowns?)$/, 'NOK'],
    [/^danish (krone|kroner|crowns?)$/, 'DKK'], [/^kron(a|e|or|er)$/, 'kr'], [/^(polish )?z[lł]ot(y|ys|ych)$/, 'PLN'], [/^(czech )?korun(a|y)?$|^czech crowns?$/, 'CZK'], [/^(hungarian )?forints?$/, 'HUF'],
    [/^(romanian )?le[iu]$/, 'RON'], [/^(malaysian )?ringgits?$/, 'MYR'], [/^(turkish )?liras?$/, 'TRY']
  ];
  const CODE = Object.keys(CODES).sort((a, b) => b.length - a.length).map(c => c.replace(/\$/g, '\\$')).join('|');
  const WORD = '(?:(?:canadian|australian|new zealand|singapore|hong kong|(?:new )?taiwan|us|u\\.s\\.|american) )?dollars?|euros?|pounds?(?: sterling)?|(?:japanese )?yen|(?:chinese )?yuan|renminbi|(?:korean )?won|(?:swiss )?francs?'
    + '|(?:swedish |norwegian |danish )?(?:krona|kronor|krone|kroner|crowns?)|(?:polish )?z[lł]ot(?:ych|ys|y)|(?:czech )?(?:koruny|koruna|korun|crowns?)|(?:hungarian )?forints?|(?:romanian )?le[iu]|(?:malaysian )?ringgits?|(?:turkish )?liras?';
  const NUMBER = "(?<![\\d.,])(?:\\d{1,3}(?:[ \\u00a0\\u202f.,'’]\\d{3})+|\\d+)(?:[.,]\\d{1,2})?(?![\\d])(?:\\s?(?:k|thousand|million|mln)\\b)?";
  const SUM = new RegExp(`(?<![A-Za-z])(${CODE})\\.?\\s?(${NUMBER})|(${NUMBER})\\s?(?:(${CODE})(?![A-Za-z])|(${WORD})(?![a-z]))`, 'gi');

  const number = s => {
    const big = /k$/i.test(s) || /thousand$/i.test(s) ? 1e3 : /(million|mln)$/i.test(s) ? 1e6 : 1, t = s.replace(/[^\d.,]/g, '').replace(/[.,]$/, '');
    const cut = big === 1 ? t.match(/^(.*)[.,](\d{1,2})$/) : t.match(/^(.*)[.,](\d+)$/);
    return cut ? (+(cut[1].replace(/[.,]/g, '') + '.' + cut[2])) * big : +t.replace(/[.,]/g, '') * big;
  };
  // "$", "¥" and "kr" belong to several countries, so the rest of the letter has to tell which one is meant.
  const HINTS = {
    $: [['CAD', /\bCAD\b|Canad|Ontario|Toronto|Vancouver|Montr[eé]al/], ['AUD', /\bAUD\b|Australi|Sydney|Melbourne/], ['NZD', /\bNZD\b|New Zealand|Auckland/], ['SGD', /\bSGD\b|Singapore/], ['HKD', /\bHKD\b|Hong Kong/], ['TWD', /\bTWD\b|Taiwan|Taipei/]],
    '¥': [['CNY', /\bCNY\b|\bRMB\b|Chin(a|ese)|Beijing|Shanghai/]], kr: [['SEK', /\bSEK\b|Swed(en|ish)/], ['NOK', /\bNOK\b|Norw(ay|egian)/], ['DKK', /\bDKK\b|Denmark|Danish|Copenhagen/]]
  };
  const clear = (code, text) => HINTS[code] ? (HINTS[code].find(h => h[1].test(text)) || [{ $: 'USD', '¥': 'JPY' }[code] || null])[0] : code;

  // What the sum is for: the nearest "per month", "a year", "each semester" in the same sentence.
  const YEARS = '20\\d\\d\\s?[/–-]\\s?(?:20)?\\d\\d', LONG = '(?:(?:first|whole|full|entire|one|academic|school|study|calendar|current|coming|next)\\s)*';
  const PERIODS = [
    ['unit', /\b(?:per|a|each|every|for each|for every)\s(?:credit|ects|module|subject|lesson|unit|hour|day|night)\b|\/\s?(?:credit|ects|hour|day|night)\b/gi],
    ['week', /\b(?:per|a|each|every)\s?week\b|\/\s?(?:week|wk)\b|\bweekly\b|\bp\.?w\.?\b/gi],
    ['month', /\b(?:per|a|each|every)\s?(?:calendar\s)?month\b|\/\s?(?:month|mo)\b|\bmonthly\b|\bpcm\b|\bp\.m\./gi],
    ['semester', /\b(?:per|a|each|every|one)\s?semester\b|\/\s?semester\b|\bsemester (?:fee|tuition)\b|\bfor the (?:first|second|autumn|spring|fall|winter|summer) semester\b/gi],
    ['term', /\b(?:per|a|each|every)\s?(?:term|trimester)\b|\/\s?(?:term|trimester)\b/gi],
    ['school', new RegExp(`\\b(?:per|a|each|every|for the|for one|for an|in the)\\s?${LONG}(?:academic|school|study)\\s?year\\b|\\bacademic year\\b|\\bfor the ${LONG}year\\b|\\b(?:for|in)\\s?(?:the\\s)?${YEARS}|${YEARS}`, 'gi')],
    ['year', new RegExp(`\\b(?:per|a|each|every)\\s?${LONG}(?:year|annum)\\b|/\\s?(?:year|yr)\\b|\\bannual(?:ly)?\\b|\\byearly\\b|\\bp\\.?a\\.`, 'gi')],
    ['whole', /\bin total\b|\btotal\b|\b(?:whole|entire|full) (?:course|programme|program|degree)\b|\bfor (?:two|both|2) semesters\b/gi]
  ];
  // A sentence ends with a line, or with a full stop before a capital letter that does not follow a short form such as "approx.".
  const SHORT = /(?:\b(?:approx|ca|e\.g|i\.e|incl|excl|min|max|no|nr|st|dr|mr|ms|mrs|prof|sept?|oct|nov|dec|jan|feb|mar|apr|aug|p\.a|a|vs)|\b[A-Z])\.$/i;
  const sentence = (text, at) => {
    let a = at, b = at; const stop = i => text[i] === '\n' || /[.!?]/.test(text[i]) && /\s/.test(text[i + 1] || ' ') && /^\s*(?:[A-Z(]|$)/.test(text.slice(i + 1, i + 6)) && !SHORT.test(text.slice(Math.max(0, i - 8), i + 1));
    while (a > 0 && !stop(a - 1)) a--; while (b < text.length && !stop(b)) b++;
    return [a, b];
  };
  const period = (text, s, others) => {
    const [a, b] = sentence(text, s.at), part = text.slice(a, b); let best = null, far = 1e9;
    for (const [name, pattern] of PERIODS) for (const m of part.matchAll(pattern)) {
      const from = a + m.index, to = from + m[0].length, after = from >= s.end, gap = after ? from - s.end : s.at - to; if (gap < 0) continue;
      // words that belong to a neighbouring sum do not count
      if (others.some(o => o !== s && (after ? o.at >= s.end && o.end <= from : o.at >= to && o.end <= s.at))) continue;
      if (after && others.some(o => o.at >= to && /^\s(?:payments?|instal?ments?|rates|parts)\s(?:of\s)?$/i.test(text.slice(to, o.at)))) continue;   // "6,500 in ten monthly payments of 650"
      const cost = after ? gap : gap * 1.6 + 6; if (cost < far) { far = cost; best = { name, at: from, end: to }; }
    }
    return best;
  };

  const PARTS = new RegExp(`\\b(\\d{1,2}|${COUNT.join('|')})\\s(?:[\\w-]+\\s){0,2}(?:instal?ments|payments|parts|rates)(?:\\sof|\\sat|,|:)?(?:\\s\\w+)?\\s?$`, 'i');
  const sums = text => {
    const list = [];
    for (const m of text.matchAll(SUM)) {
      const code = m[1] || m[4], digits = m[2] || m[3];
      let currency = code ? CODES[code] : (WORDS.find(w => w[0].test(m[5].toLowerCase())) || [])[1];
      if (!currency) continue;                                                                  // "ft", "Rm" and the like
      currency = clear(currency, text); const value = number(digits); if (!currency || !(value > 0)) continue;
      const trim = m[0].length - m[0].trimEnd().length; list.push({ at: m.index, end: m.index + m[0].length - trim, value, currency });
    }
    // "between 500 and 700 USD", "EUR 500-600", "€1,000 to €1,300": one sum, and the higher number counts
    const out = [], join = /^\s?(?:-|–|—|to|and|or)\s?$/i, plain = `(${NUMBER.replace('(?<![\\d.,])', '(?<![\\d.,/])')})`, year = v => v >= 2000 && v <= 2050;
    for (let i = 0; i < list.length; i++) {
      const s = list[i], next = list[i + 1], fits = (lo, hi, any) => hi > lo && (any || hi <= lo * 4);
      const between = /\bbetween\s*$/i.test(text.slice(Math.max(0, s.at - 9), s.at)), gap = next && text.slice(s.end, next.at);
      if (next && join.test(gap) && (!/and/i.test(gap) || between) && s.currency === next.currency && fits(s.value, next.value, between)) { out.push({ ...next, at: s.at, low: s.value }); i++; continue; }
      const left = text.slice(0, s.at).match(new RegExp(`(\\bbetween\\s+)?${plain}\\s?(-|–|—|to|and)\\s?$`, 'i')), right = text.slice(s.end).match(new RegExp(`^\\s?(-|–|—|to|and)\\s?${plain}(?!\\s?(?:%|st|nd|rd|th|[/.]\\d))`, 'i'));
      if (left && (left[3].toLowerCase() !== 'and' || left[1])) { const lo = number(left[2]); if (fits(lo, s.value) && !(year(lo) && !/[.,\s]/.test(left[2]))) { const cut = s.at - left[0].length + (left[1] || '').length; out.push({ ...s, at: cut, low: lo }); continue; } }
      if (right && (right[1].toLowerCase() !== 'and' || between)) { const hi = number(right[2]); if (fits(s.value, hi) && !(year(hi) && !/[.,\s]/.test(right[2]))) { out.push({ ...s, end: s.end + right[0].length, value: hi, low: s.value }); continue; } }
      out.push(s);
    }
    out.forEach(s => {
      s.text = text.slice(s.at, s.end); s.period = period(text, s, out);
      const m = text.slice(Math.max(0, s.at - 60), s.at).match(PARTS); if (m) s.parts = +m[1] || COUNT.indexOf(m[1].toLowerCase()) + 1;   // "in two instalments of 4,800"
    });
    return out;
  };

  // Sums in a currency the page has no plan for. They are not read, but the person should know why.
  const FOREIGN = [
    ['RUB', '₽|RUB|RUR', 'roubles?|rubles?'], ['BYN', 'BYN', 'belarusian (?:roubles?|rubles?)'], ['KZT', '₸|KZT', '(?:kazakh(?:stani)? )?tenge'], ['UAH', '₴|UAH', '(?:ukrainian )?hryvni?as?'], ['UZS', 'UZS', '(?:uzbek )?soums?|uzbek sums?'],
    ['INR', '₹|INR', '(?:indian )?rupees?'], ['AED', 'AED', '(?:uae )?dirhams?'], ['THB', '฿|THB', '(?:thai )?baht'], ['ILS', '₪|ILS|NIS', '(?:israeli )?(?:new )?shekels?'], ['BRL', 'R\\$|BRL', '(?:brazilian )?rea(?:l|is)'], ['ZAR', 'ZAR', '(?:south african )?rand']
  ].map(([code, sign, word]) => [code, new RegExp(`(?<![A-Za-z])(?:${sign})\\.?\\s?${NUMBER}|${NUMBER}\\s?(?:(?:${sign})(?![A-Za-z])|(?:${word})(?![a-z]))`, 'i')]);
  const foreign = text => (FOREIGN.find(f => f[1].test(text)) || [null])[0];

  // ---------- dates ----------
  const MONTH = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
  const DAY = '(\\d{1,2})(?:\\s?(?:st|nd|rd|th))?', month = s => 'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(s.slice(0, 3).toLowerCase()) / 3;
  const DATES = [
    [`(20\\d\\d)-(\\d\\d)-(\\d\\d)`, m => [+m[1], m[2] - 1, +m[3]]],
    [`${DAY}(?: of)? ${MONTH}\\.?,? (20\\d\\d)`, m => [+m[3], month(m[2]), +m[1]]],
    [`${MONTH}\\.? ${DAY},? (20\\d\\d)`, m => [+m[3], month(m[1]), +m[2]]],
    [`(\\d{1,2})[./](\\d{1,2})[./](20\\d\\d|\\d\\d)(?!\\d)`, (m, text) => { const y = +m[3] < 100 ? 2000 + +m[3] : +m[3], us = +m[2] > 12 || m[0].includes('/') && +m[1] <= 12 && /\$|\bUSD\b/.test(text) && !/CAD|AUD|NZD|Canad|Austral|New Zealand/.test(text); return us ? [y, m[1] - 1, +m[2]] : [y, m[2] - 1, +m[1]]; }],
    [`${DAY}(?: of)? ${MONTH}(?![a-z])`, m => [null, month(m[2]), +m[1]]],
    [`${MONTH}\\.? ${DAY}(?![\\d,]*\\d)`, m => [null, month(m[1]), +m[2]]],
    [`${MONTH}\\.?,? (20\\d\\d)`, m => [+m[2], month(m[1]), null]]
  ].map(([p, f]) => [new RegExp(`(?<![\\w/.-])${p}(?![\\w/])`, 'gi'), f]);
  const dates = text => {
    const list = [];
    for (const [pattern, read] of DATES) for (const m of text.matchAll(pattern)) {
      const at = m.index, end = at + m[0].length, [y, mon, d] = read(m, text);
      if (mon < 0 || mon > 11 || d !== null && (d < 1 || d > 31) || list.some(x => at < x.end && end > x.at)) continue;
      list.push({ at, end, y, m: mon, d, text: m[0] });
    }
    return list.sort((a, b) => a.at - b.at);
  };

  // ---------- lengths ----------
  const N = `(?<![\\w.,])(\\d{1,2}|${COUNT.join('|')})`, STUDIES = '(?:course|programme|program|masters?|bachelor|degree|diploma|study|studies|exchange)\\b';
  // Months are always a length. Years only when the course itself is meant: "a one-year master programme", "the course lasts two years".
  const LENGTHS = [
    [`${N}[ -]months?\\b`, 1, false], [`${N}[ -]years?(?=[ -](?:(?!(?:years?|visa|permit|insurance|contract|scholarship|experience|work)\\b)[\\w’'-]+ ){0,3}${STUDIES})`, 12, true], [`(?<=\\b(?:lasts?|takes?|duration|length)\\b[^.\\n\\d]{0,14})${N}[ -](?:academic )?years?\\b`, 12, true]
  ].map(([p, k, sure]) => [new RegExp(p, 'gi'), k, sure]);
  const lengths = text => LENGTHS.flatMap(([p, k, sure]) => [...text.matchAll(p)].map(m => ({ at: m.index, end: m.index + m[0].length, text: m[0], months: k * (+m[1] || COUNT.indexOf(m[1].toLowerCase()) + 1), sure }))).sort((a, b) => a.at - b.at);

  // "four terms a year", "three trimesters": how many times a sum "per term" is paid. Three if the letter does not say.
  const terms = text => { const m = text.match(/\b(two|three|four|2|3|4) (?:\w+ )?(?:terms|trimesters|quarters)\b/i); return m ? +m[1] || COUNT.indexOf(m[1].toLowerCase()) + 1 : 3; };

  root.Find = { sums, foreign, dates, lengths, terms, sentence, number };
  if (typeof module !== 'undefined') module.exports = root.Find;
})(typeof self !== 'undefined' ? self : {});

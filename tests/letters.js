// node tests/letters.js        : the 24 letters of the last check
// node tests/letters.js test   : the 24 letters of the check before it
// node tests/letters.js tune   : the 72 letters the reader was adjusted on
// All letters are invented. A field counts as right when the number is the one a careful person would write down, or when both say "not in the letter".
const fs = require('fs'), path = require('path'), Reader = require('../reader/reader.js');
const RATES = new Function(fs.readFileSync(path.join(__dirname, '../rates.js'), 'utf8') + ';return RATES')(), euros = (v, c) => v / RATES[c].v.at(-1);
const set = ['tune', 'test'].includes(process.argv[2]) ? process.argv[2] : 'last', letters = require(`./letters-${set}.js`), near = (a, b) => a === b || a && b && Math.abs(a - b) < Math.max(1.01, b * .006);
(async () => {
  const tools = await require('./net.js')(), right = { currency: 0, tuition: 0, living: 0, months: 0 }, t0 = Date.now(); let whole = 0;
  for (const l of letters) {
    const r = await Reader.read(l.text, { ...tools, euros }), wrong = Object.keys(right).filter(k => { const ok = near(r[k], l.want[k]); if (ok) right[k]++; return !ok; });
    if (wrong.length) console.log(`  ${l.id}: ` + wrong.map(k => `${k} ${r[k]} instead of ${l.want[k]}${r.quotes[k] ? ' (' + r.quotes[k].map(q => q.text).join(' .. ') + ')' : ''}`).join('; ')); else whole++;
  }
  console.log(`${set}: ` + Object.entries(right).map(([k, n]) => `${k} ${n}/${letters.length}`).join(', ') + `. All four right: ${whole}/${letters.length}. ${((Date.now() - t0) / letters.length / 1000).toFixed(1)} s per letter.`);
})();

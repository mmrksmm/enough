// The honest check quoted at the end of the page: what would the program's advice have been worth in the past?
// Run it with: node tests/backtest.js
//
// Every currency with a long history (all the ones from the European Central Bank) against the euro, the dollar and the pound.
// Every September start that has at least five years of earlier courses. For each one the program sees only the courses that
// had already finished by then, gives its smallest change, and that change is then played on the course that followed.
const fs = require('fs'), path = require('path'), assert = require('assert'), Calc = require('../calc.js');
const RATES = new Function(fs.readFileSync(path.join(__dirname, '../rates.js'), 'utf8') + ';return RATES')();

const HOSTS = ['EUR', 'USD', 'GBP'], HOMES = Object.keys(RATES).filter(c => RATES[c].src === 'ecb' && !HOSTS.includes(c));
const STEP = { swap: 5, extra: 1 }, YEARS = 5, SEPTEMBER = 8;
const ok = (plan, change, start) => Calc.play(RATES, plan, { ...Calc.NONE, ...change }, start).ok;

const sum = { homes: HOMES.length, starts: 0, ranOut: 0, savedBySwap: 0, savedByExtra: 0, savedByPrepay: 0, halfRanOut: 0 };
for (const home of HOMES) for (const host of HOSTS) {
  const plan = { home, host, months: 10, share: 50, interest: 0, fee: 0, spare: 10 }, all = Calc.starts(RATES, plan);
  for (const start of all) {
    const known = all.filter(s => s + plan.months <= start);
    if (start % 12 !== SEPTEMBER || known.length < YEARS * 12) continue;
    sum.starts++;
    if (!ok(plan, { swap: 50 }, start)) sum.halfRanOut++;
    if (ok(plan, {}, start)) continue;
    sum.ranOut++;
    const advice = key => ({ [key]: Calc.smallest(RATES, plan, key, STEP[key], known) });
    if (ok(plan, advice('swap'), start)) sum.savedBySwap++;
    if (ok(plan, advice('extra'), start)) sum.savedByExtra++;
    if (ok(plan, { prepay: true }, start)) sum.savedByPrepay++;
  }
}
console.log(sum);

// The numbers written on the page. When the rates are updated and this fails, change the page too.
const page = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8').match(/data-t="test">([^<]+)/)[1];
for (const n of [sum.homes, sum.starts, sum.ranOut, sum.savedBySwap]) assert(page.replace(/,(?=\d{3})/g, '').match(new RegExp(`\\b${n}\\b`)), `the page does not say ${n}`);
assert.equal(sum.halfRanOut, 0);
console.log('the page says the same');

// Checks the calculation on small cases that can be worked out by hand. Run it with: node tests/calc.js
const assert = require('assert'), Calc = require('../calc.js'), { NONE } = Calc;
const near = (a, b) => assert(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
const plan = { home: 'H', host: 'E', months: 10, share: 0, interest: 0, fee: 0, spare: 0 };
const rates = home => ({ E: { s: 0, v: Array(home.length).fill(1) }, H: { s: 0, v: home } });
const flat = rates(Array(11).fill(1)), jump = rates([1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2]);      // the price doubles in the sixth month
const play = (r, p = {}, change = {}) => Calc.play(r, { ...plan, ...p }, { ...NONE, ...change }, 0);

// All the bills of a course add up to its whole cost.
for (const months of [4, 7, 10, 12]) for (const share of [0, 35, 90]) for (const prepay of [false, true]) {
  let all = 0; for (let k = 0; k < months; k++) all += Calc.bill({ months, share }, { ...NONE, prepay }, k); near(all, 1);
}
near(Calc.bill({ months: 10, share: 50 }, NONE, 0), .05 + .25); near(Calc.bill({ months: 10, share: 50 }, NONE, 5), .05 + .25);
near(Calc.bill({ months: 10, share: 50 }, { ...NONE, prepay: true }, 0), .05 + .5);

// Nothing moves: exactly enough, and nothing is left.
assert(play(flat).ok); near(play(flat).left[10], 0);

// The price doubles after five payments of 0.1. The other 0.5 is now worth 0.25: two payments and a half.
const fall = play(jump); assert(!fall.ok); assert.equal(fall.lasted, 7); near(fall.left[10], -.25);

// Half exchanged at once pays for the second half of the course, whatever happens to the price.
assert(play(jump, {}, { swap: 50 }).ok); assert(play(jump, {}, { swap: 100 }).ok); assert(!play(jump, {}, { swap: 20 }).ok);

// 50% more money: 0.5 is paid at the old price, 1.0 is left and is worth 0.5 at the new one.
assert(play(jump, {}, { extra: 50 }).ok); assert(!play(jump, {}, { extra: 49 }).ok); near(play(jump, { spare: 50 }).left[10], 0);

// A fee of 10% takes a tenth of everything that is exchanged. Interest works the other way.
near(play(flat, { fee: 10 }).left[10], -.1); assert(play(flat, { interest: 12 }).left[10] > .04);

// Tuition paid on day one is out of danger: only the living costs meet the new price.
near(play(jump, { share: 50 }, { prepay: true }).left[10], -.125);

// The smallest change is enough, and one step less is not.
const long = rates(Array.from({ length: 200 }, (_, i) => 1 + .5 * Math.sin(i / 7))), list = Calc.starts(long, plan);
assert.equal(list.length, 190);
for (const [key, step] of [['swap', 5], ['extra', 1]]) {
  const v = Calc.smallest(long, plan, key, step, list), at = x => Calc.chance(long, plan, { ...NONE, [key]: x }, list);
  assert(v > 0 && at(v) >= Calc.TARGET && at(v - step) < Calc.TARGET);
}
console.log('the calculation is right in every case');

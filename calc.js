// The whole calculation. No page code here, so it can be tested on its own (see tests/).
// A plan: { home, host, months, share, interest, fee, spare }
//   home, host  currency of the savings, currency of the costs
//   months      length of the course, from 4 to 12
//   share       tuition as a % of the whole cost, paid half at the start and half in the middle
//   interest    % a year earned on savings that are still in the home currency
//   fee         % lost each time home money is exchanged
//   spare       % saved on top of the whole cost
// Changes a person can try: { swap, extra, prepay }
//   swap        % of the savings exchanged on day one and kept until the home money is spent
//   extra       % of the whole cost saved in addition
//   prepay      all tuition paid on day one
// The whole cost counts as 1. The page multiplies by the real amount when it shows money.
const Calc = (() => {
  const TARGET = 0.95;
  const NONE = { swap: 0, extra: 0, prepay: false };

  // Price of one unit of the host currency in home currency. i counts months from January 1999.
  const price = (rates, home, host, i) => {
    const a = rates[home], b = rates[host], x = a.v[i - a.s], y = b.v[i - b.s];
    return x && y ? x / y : 0;
  };
  const lastMonth = (rates, home, host) => Math.min(...[home, host].map(c => rates[c].s + rates[c].v.length)) - 1;

  // Every past month from which a full course fits into the rate history.
  const starts = (rates, plan) => {
    const list = [], first = Math.max(rates[plan.home].s, rates[plan.host].s), end = lastMonth(rates, plan.home, plan.host);
    for (let i = first; i + plan.months <= end; i++) list.push(i);
    return list;
  };

  // What has to be paid in month k.
  const bill = (plan, change, k) => {
    const tuition = plan.share / 100, half = Math.floor(plan.months / 2);
    const fees = change.prepay ? (k === 0 ? tuition : 0) : (k === 0 || k === half ? tuition / 2 : 0);
    return (1 - tuition) / plan.months + fees;
  };

  // Plays one course that starts in a real past month.
  //   left[k]  money in hand after k months, in host currency; below zero is what is missing
  //   gap[k]   the same money minus everything still to be paid; this is what a thread shows
  const play = (rates, plan, change, start) => {
    const n = plan.months, keep = 1 - plan.fee / 100, grow = (1 + plan.interest / 100) ** (1 / 12);
    const total = 1 + (plan.spare + change.extra) / 100, at = k => price(rates, plan.home, plan.host, start + k);
    let host = total * change.swap / 100 * keep;                 // already exchanged
    let home = total * (1 - change.swap / 100) * at(0);          // still in the home currency
    let ahead = 1, owed = 0, lasted = n;
    const left = [host + home / at(0) * keep], gap = [left[0] - 1];
    for (let k = 0; k < n; k++) {
      let need = bill(plan, change, k);
      ahead -= need;
      // Home money goes first, because it is the part that can lose value. The exchanged part waits for the end.
      const fromHome = Math.min(home / at(k) * keep, need);
      home = Math.max(0, home - fromHome / keep * at(k)); need -= fromHome;
      const fromHost = Math.min(host, need);
      host -= fromHost; need -= fromHost;
      if (need > 1e-9) { if (!owed) lasted = k; owed += need; }
      home *= grow;
      left.push(host + home / at(k + 1) * keep - owed);
      gap.push(left[k + 1] - ahead);
    }
    return { start, left, gap, lasted, ok: owed === 0 };
  };

  // How often the money lasted, from 0 to 1.
  const chance = (rates, plan, change, list) => list.filter(s => play(rates, plan, change, s).ok).length / list.length;

  // The smallest single change that reaches the target. null when even 100% is not enough.
  const smallest = (rates, plan, key, step, list) => {
    for (let v = 0; v <= 100; v += step) if (chance(rates, plan, { ...NONE, [key]: v }, list) >= TARGET) return v;
    return null;
  };
  return { TARGET, NONE, price, lastMonth, starts, bill, play, chance, smallest };
})();
if (typeof module !== 'undefined') module.exports = Calc;

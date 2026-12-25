"""The calculation once more, written on its own in Python, and compared with calc.js on random plans.
Run it with: python tests/second.py        (needs Node.js too)

calc.js walks through the months and keeps two purses. This one works the other way round: it first writes down every
payment, then takes each one from the home purse and, when that is empty, from the purse that was exchanged on day one."""
import json, pathlib, random, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
PLANS = 4000
JS = """
const fs = require('fs'), Calc = require('./calc.js'), RATES = new Function(fs.readFileSync('rates.js', 'utf8') + ';return RATES')();
const out = JSON.parse(fs.readFileSync(0, 'utf8')).map(([plan, change]) => { const list = Calc.starts(RATES, plan).map(s => Calc.play(RATES, plan, change, s)); return [list.length, list.filter(r => r.ok).length, list.reduce((n, r) => n + r.left.at(-1), 0), list.reduce((n, r) => n + r.lasted, 0)]; });
console.log(JSON.stringify({ rates: RATES, out }));
"""


def course(cost_of, plan, change, start):
    """What is left at the end (below zero: what is missing) and how many months were paid in full."""
    n, tuition, keep = plan["months"], plan["share"] / 100, 1 - plan["fee"] / 100
    bills = [(1 - tuition) / n] * n
    if change["prepay"]:
        bills[0] += tuition
    else:
        bills[0] += tuition / 2
        bills[n // 2] += tuition / 2
    saved = 1 + (plan["spare"] + change["extra"]) / 100
    reserve = saved * change["swap"] / 100 * keep
    purse = saved * (1 - change["swap"] / 100) * cost_of(start)
    missing, paid = 0.0, n
    for month, bill in enumerate(bills):
        price = cost_of(start + month) / keep             # home money for one unit of the bill, the fee included
        part = min(bill, purse / price)
        purse = (purse - part * price) * (1 + plan["interest"] / 100) ** (1 / 12)
        rest = bill - part
        from_reserve = min(rest, reserve)
        reserve -= from_reserve
        if rest - from_reserve > 1e-9:
            paid = min(paid, month)
            missing += rest - from_reserve
    return reserve + purse * keep / cost_of(start + n) - missing, paid, missing == 0


def main():
    dice = random.Random(2026)
    names = re.findall(r"^\s*([A-Z]{3})\s*:", (ROOT / "rates.js").read_text(encoding="utf-8"), re.M) or re.findall(r"\b([A-Z]{3}):\s*\{", (ROOT / "rates.js").read_text(encoding="utf-8"))
    jobs = []
    for _ in range(PLANS):
        home, host = dice.sample(names, 2)
        plan = dict(home=home, host=host, months=dice.randint(4, 12), share=dice.randint(0, 90), interest=dice.choice([0, 3, 12.5, 40]), fee=dice.choice([0, 0.5, 2, 5]), spare=dice.randint(0, 40))
        jobs.append([plan, dict(swap=dice.choice([0, 0, 25, 50, 100, dice.randint(1, 99)]), extra=dice.choice([0, 0, 5, 30]), prepay=dice.random() < 0.3)])
    answer = json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, input=json.dumps(jobs), capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    rates, courses = answer["rates"], 0
    for (plan, change), (count, lasted, left, months) in zip(jobs, answer["out"]):
        a, b = rates[plan["home"]], rates[plan["host"]]
        cost_of = lambda i: a["v"][i - a["s"]] / b["v"][i - b["s"]]
        first, last = max(a["s"], b["s"]), min(a["s"] + len(a["v"]), b["s"] + len(b["v"])) - 1
        mine = [course(cost_of, plan, change, s) for s in range(first, last - plan["months"] + 1)]
        courses += len(mine)
        assert (len(mine), sum(m[2] for m in mine), sum(m[1] for m in mine)) == (count, lasted, months), (plan, change)
        assert abs(sum(m[0] for m in mine) - left) < 1e-6 * max(1, count), (plan, change)
    print(f"both programs agree on {PLANS} random plans, {courses} courses")


main()

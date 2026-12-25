# Enough

Will your money last a year of study abroad if the exchange rate moves?

**Try it: https://mmrksmm.github.io/enough/**

![The first screen: every beam is a course started in one past month](light/preview.jpg)

Students often save in one currency and pay in another. Enough takes a budget and replays it on real past exchange rates: it starts the course in every month of the known history and shows in how many of them the money would have lasted to the end. Then it looks for the smallest change that makes the money last in at least 95% of cases.

Made for the Global FinTech Innovation Challenge 2026.

## What it does

- replays a budget on real past rates, month by month
- finds the smallest change that helps: exchange part of the savings early, save a little more, or pay all tuition on day one
- tests the plan against five known currency crashes
- reads the university's admission letter with a small AI model and fills in the budget from it
- writes a plan for the family that can be copied, in English or Russian

It does not predict exchange rates, and it does not save or send what you type. It is an educational tool, not financial advice.

## How the letter is read

1. Ordinary code finds every sum, date and length of time in the letter.
2. A language model, MobileBERT trained to answer questions on SQuAD 2, is asked about the tuition, the monthly costs and the dates. It only gives points to the places found in step 1, so it cannot make up a number that is not in the letter.
3. Ordinary code does the arithmetic: two semesters make a year, 52 weeks make 12 months, and so on.
4. The page marks the words each number came from. The person checks and corrects the numbers before anything goes into the budget.

If the letter does not say something, the page says so and leaves the field empty.

The model runs in the browser, on the person's own device. The letter is not sent anywhere, there is no server and no key. The first reading loads 25 MB, and the browser keeps them.

**How well it works.** The reader was adjusted on invented letters. When it was ready, it read 24 new ones that it had never seen, with four values in each: currency, tuition, monthly costs and months of study. The first run got 91 of 96 values right, and 19 of the 24 letters completely right. Of the five mistakes, three were an empty field and two a wrong number. We have corrected them since, so a new letter should be compared with the first run and not with today's result. We also wrote all these letters ourselves, and real ones may be harder. That is why every number is shown with its source and can be changed.

**Limits.** It reads letters in English. It cannot read a scan or a photo, only text or a PDF with text in it.

## Run it

There is nothing to build. Open `index.html` in a browser, and everything works except the letter, which needs a web server:

```
python -m http.server 8000
```

## Check it

```
node tests/calc.js        the calculation, on cases that can be worked out by hand
node tests/backtest.js    the advice, on 1,392 past Septembers; the page quotes these numbers
node tests/letters.js     the reader, on the 24 letters of the last check
python tests/second.py    the calculation again, written separately in Python, on 4,000 random plans
```

They need only Node.js, and Python for the last one. `node tests/letters.js test` reads the 24 letters of the check before that one, and `node tests/letters.js tune` the 72 letters the reader was adjusted on.

## Files

| File | What is inside |
| --- | --- |
| `index.html` | the page and its English words |
| `words.js` | the Russian words |
| `calc.js` | the calculation: ordinary arithmetic, no AI |
| `rates.js` | monthly exchange rates |
| `letter.js` | hands a letter or a PDF to the reader |
| `reader/` | the reader: finding the numbers, the model and what runs it |
| `app.js` | drawing, controls and text |
| `style.css`, `theme.css` | the look; colours are in `theme.css` |
| `tests/` | the checks above |

## Data and other people's work

- European Central Bank reference rates, through the CurrencyConverter package
- for 16 currencies, open exchange-api snapshots from March 2024 to December 2026
- the Geist typeface, SIL Open Font License, see `fonts/OFL.txt`
- the language model, ONNX Runtime Web and PDF.js, see `reader/NOTICE.md`

# Enough

Will your money last a year of study abroad if the exchange rate moves?

Try it: https://mmrksmm.github.io/enough/

![The first screen. Every beam is a course started in one past month](light/preview.jpg)

Many students save in one currency and pay for their studies in another. Enough takes a budget and replays it on real past exchange rates. It starts the course in every month of the known history and counts how often the money would have lasted to the end. Then it looks for the smallest change that makes the money last in at least 95% of cases, such as exchanging part of the savings early, saving a little more, or paying all tuition on day one.

You can also test the plan against five known currency crashes and copy a written plan for your family, in English or Russian.

I made it for the Global FinTech Innovation Challenge 2026. The idea, the visual design and the product design are mine, and the code was written with the help of an AI assistant.

## Decisions

- It replays real past rates and doesn't try to predict future ones.
- The calculation is ordinary arithmetic with no AI in it. It is checked by a second program written separately in Python.
- Everything runs in the browser. A budget and an admission letter are private, so nothing you type is sent or saved.

Enough is an educational tool, not financial advice.

## Reading an admission letter

You can paste the university's letter, and the page fills in the budget from it.

1. Ordinary code finds every sum, date and length of time in the letter.
2. A small language model, MobileBERT trained on SQuAD 2, is asked about tuition, monthly costs and dates. It can only choose among the places found in step 1, so it can't invent a number.
3. Ordinary code does the arithmetic. Two semesters make a year, 52 weeks make 12 months.
4. The page marks the words each number came from, and you check the numbers before they go into the budget. If the letter doesn't mention something, the field stays empty.

The first reading loads 25 MB, which the browser keeps.

The reader was tuned on made-up letters and then tried on 24 new ones with four values in each. The first run got 91 of 96 values right and read 19 of the 24 letters without a mistake. Three of the mistakes were empty fields and two were wrong numbers. They have been fixed since, so the first run is the fair number to look at. Real letters may be harder than made-up ones.

It reads English letters, as text or as a PDF with text in it. Scans and photos don't work. The sums have to be in one of the 22 currencies the page can plan in. If a letter is in roubles, for example, the page says so.

## Run it

There is nothing to build. Open `index.html` in a browser. Only the letter needs a web server:

```
python -m http.server 8000
```

## Tests

You need Node.js, and Python for the last one.

```
node tests/calc.js        the calculation, on cases that can be worked out by hand
node tests/backtest.js    the advice, on 1,392 past Septembers
node tests/letters.js     the reader, on the 24 letters
python tests/second.py    the calculation again in Python, on 4,000 random plans
```

`node tests/letters.js test` reads the 24 letters of the check before that one, and `node tests/letters.js tune` the 72 letters used for tuning.

## Files

| File | What is inside |
| --- | --- |
| `index.html`, `words.js` | the page, and its Russian text |
| `calc.js` | the calculation |
| `rates.js` | monthly exchange rates |
| `letter.js`, `reader/` | reading the letter: finding the numbers, the model and what runs it |
| `app.js` | drawing and controls |
| `style.css`, `theme.css` | the look |

## Sources

- European Central Bank reference rates, through the CurrencyConverter package
- for 16 currencies, open exchange-api snapshots from March 2024 to December 2026
- the Geist typeface, SIL Open Font License, see `fonts/OFL.txt`
- the language model, ONNX Runtime Web and PDF.js, see `reader/NOTICE.md`

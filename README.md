# Enough

Will your money last a year of study abroad if the exchange rate moves?

Students often save in one currency and pay in another. Enough takes a budget and replays it on real past exchange rates: it starts the course in every month of the known history and shows in how many of them the money would have lasted to the end. Then it looks for the smallest change that makes the money last in at least 95% of cases.

Made for the Global FinTech Innovation Challenge 2026.

## What it does

- replays a budget on real past rates, month by month
- finds the smallest change that helps: exchange part of the savings early, save a little more, or pay all tuition on day one
- tests the plan against five known currency crashes
- writes a plan for the family that can be copied, in English or Russian

It does not predict exchange rates, and it does not save or send what you type. It is an educational tool, not financial advice.

## Run it

There is nothing to build. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Files

| File | What is inside |
| --- | --- |
| `index.html` | the page and its English words |
| `words.js` | the Russian words |
| `calc.js` | the calculation: ordinary arithmetic, no AI |
| `rates.js` | monthly exchange rates |
| `letter.js` | reads a university letter. This is a demo: it knows one sample letter, and no AI is connected yet |
| `app.js` | drawing, controls and text |
| `style.css`, `theme.css` | the look; colours are in `theme.css` |

## Data

- European Central Bank reference rates, through the CurrencyConverter package
- for 16 currencies, open exchange-api snapshots from March 2024 to December 2026

The Geist typeface is used under the SIL Open Font License, see `fonts/OFL.txt`.

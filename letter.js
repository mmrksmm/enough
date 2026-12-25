// The letter reader. THIS IS A DEMO: no AI is connected yet, and only the sample letter is "read".
//
// To plug in the real AI, replace the body of readLetter() and set LETTER_DEMO to false. Nothing else on the page
// has to change. readLetter(text) gets the letter as plain text and returns a promise of one object:
//
//   {
//     currency: 'EUR',        // three-letter code
//     tuition: 7200,          // for the whole year, a plain number
//     living: 780,            // for one month, a plain number
//     months: 10,             // length of the course, from 4 to 12
//     quotes: {               // the exact words in the letter where each value was found, one or several
//       tuition: ['€7,200'], living: ['€780 a month'], months: ['1 September 2027', '30 June 2028']
//     }
//   }
//
// Rules for the real version:
//   - use null for anything the letter does not say. The page then keeps the person's own number. Never guess.
//   - every quote must be copied from the letter letter by letter. The page marks it, so the person can check it.
//   - return only what was read. All arithmetic stays in app.js and calc.js.
//   - if the letter cannot be read, reject the promise. The page asks the person to type the numbers.
//   - never put a paid key in this file: everyone who opens the page can read it. The key belongs on a small server.
const LETTER_DEMO = true;

const readLetter = async text => ({
  currency: 'EUR', tuition: 7200, living: 780, months: 10,
  quotes: { tuition: ['€7,200'], living: ['€780 a month'], months: ['1 September 2027', '30 June 2028'] }
});

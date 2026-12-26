// The way from the page to the letter reader. The reader itself is in reader/: a small model that runs in the browser, on this device.
// readLetter(text, tell) returns a promise of
//
//   {
//     text,                  // the letter with broken lines put together, the places below count in it
//     currency: 'EUR',       // three-letter code
//     tuition: 7200,         // for the whole year
//     living: 780,           // for one month
//     months: 10,            // length of the course up to a year
//     whole: 10,             // its full length, may be longer than a year
//     foreign: null,         // 'RUB' when all sums are in a currency the page does not plan in
//     quotes: { tuition: [{ at, end, text }], living: [...], months: [...] },   // the exact words each number came from
//     how: { tuition: { value, per, times }, living: { value, per, times, low } }   // "2,300 per semester, times 2"
//   }
//
// Anything the letter does not say is null, the reader never guesses. tell({ load, of }) and tell({ step, of }) report progress.
let reader = null, letters = 0;
const readLetter = (text, tell = () => {}) => new Promise((done, fail) => {
  const id = ++letters, stop = e => { reader?.terminate(); reader = null; fail(e); };
  try { reader ||= new Worker('reader/worker.js'); } catch (e) { return stop(e); }
  reader.onerror = e => stop(new Error(e.message || 'worker'));
  reader.onmessage = ({ data }) => { if (data.done && data.id === id) done(data.done); else if (data.fail && data.id === id) stop(new Error(data.fail)); else tell(data); };
  reader.postMessage({ id, text });
});
// Text of a chosen file: a PDF or plain text. The PDF code is loaded only when it is needed.
const openLetter = async file => {
  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return file.text();
  const pdf = await import('./reader/pdf/pdf.min.mjs'); pdf.GlobalWorkerOptions.workerSrc = new URL('reader/pdf/pdf.worker.min.mjs', document.baseURI).href;
  const book = await pdf.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, disableFontFace: true }).promise, pages = [];
  for (let n = 1; n <= Math.min(book.numPages, 12); n++) {
    let page = '', y = null;
    for (const i of (await (await book.getPage(n)).getTextContent()).items) {
      const top = i.transform?.[5] ?? y; if (y !== null && y - top > 1.9 * (i.height || 12) && page.endsWith('\n')) page += '\n';   // a wide gap is a new paragraph
      page += (i.str || '') + (i.hasEOL ? '\n' : ''); if (i.str?.trim()) y = top;
    }
    pages.push(page);
  }
  book.destroy?.(); return pages.join('\n\n');
};

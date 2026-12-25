// Cuts a text into the word pieces the model was trained on (BERT, lower case) and remembers where each piece stood in the text.
(root => {
  const isMark = c => /[\p{P}\p{S}]/u.test(c), plain = s => s.normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
  const words = text => {
    const out = []; let from = -1;
    const close = to => { if (from >= 0) out.push([from, to]); from = -1; };
    for (let i = 0; i < text.length; i++) { const c = text[i]; if (/\s/.test(c)) close(i); else if (isMark(c)) { close(i); out.push([i, i + 1]); } else if (from < 0) from = i; }
    close(text.length); return out;
  };
  root.Tokens = vocab => {
    const ids = new Map(vocab.split('\n').map((w, i) => [w.replace(/\r$/, ''), i])), UNK = ids.get('[UNK]');
    const encode = text => {
      const out = [];
      for (const [a, b] of words(text)) {
        const w = plain(text.slice(a, b)), same = w.length === b - a, parts = []; let i = 0;
        while (i < w.length) { let j = w.length, id; for (; j > i; j--) if ((id = ids.get((i ? '##' : '') + w.slice(i, j))) !== undefined) break; if (j === i) { parts.length = 0; break; } parts.push([id, i, j]); i = j; }
        if (!parts.length) out.push({ id: UNK, at: a, end: b }); else for (const [id, x, y] of parts) out.push({ id, at: same ? a + x : a, end: same ? a + y : b });
      }
      return out;
    };
    return { encode, CLS: ids.get('[CLS]'), SEP: ids.get('[SEP]') };
  };
  if (typeof module !== 'undefined') module.exports = root.Tokens;
})(typeof self !== 'undefined' ? self : {});

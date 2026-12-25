// Reads a letter away from the page, so the page stays smooth. The model and the code come from this site, and the letter stays on the device.
// The page sends { id, text } and gets { load, of } while the files come, { id, step, of } while the model reads, then { id, done } or { id, fail }.
importScripts('model/ort.js', '../rates.js', 'find.js', 'tokens.js', 'reader.js');

const FILES = { 'vocab.txt': 231508, 'ort.wasm.gz': 3799557, 'mobilebert.onnx.gz': 20917215 }, ALL = Object.values(FILES).reduce((a, b) => a + b);
const here = name => new URL('model/' + name, location.href).href;
let came = 0, tools = null;

// Each file is downloaded once. The browser keeps the files, so the next letter starts at once and also works offline.
const file = async name => {
  const box = await self.caches?.open('enough-reader-1').catch(() => null), kept = await box?.match(here(name));
  let data;
  if (kept) data = await kept.arrayBuffer();
  else {
    const res = await fetch(here(name)); if (!res.ok) throw new Error(name + ': ' + res.status);
    const count = new TransformStream({ transform(part, out) { came += part.length; postMessage({ load: Math.min(came, ALL), of: ALL }); out.enqueue(part); } });
    data = await new Response(res.body.pipeThrough(count)).arrayBuffer(); await box?.put(here(name), new Response(data.slice(0))).catch(() => {});
  }
  const packed = new Uint8Array(data, 0, 2); if (packed[0] !== 0x1f || packed[1] !== 0x8b) return data;
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
};

const start = async () => {
  came = 0; const [vocab, wasm, weights] = await Promise.all(Object.keys(FILES).map(file));
  ort.env.logLevel = 'error'; ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = wasm; ort.env.wasm.wasmPaths = here('');
  const model = await ort.InferenceSession.create(new Uint8Array(weights)), long = a => new ort.Tensor('int64', BigInt64Array.from(a, BigInt), [1, a.length]);
  const net = async (ids, types) => { const o = await model.run({ input_ids: long(ids), attention_mask: long(ids.map(() => 1)), token_type_ids: long(types) }); return { start: o.start_logits.data, end: o.end_logits.data }; };
  return { net, tokens: Tokens(new TextDecoder().decode(vocab)), euros: (v, c) => v / RATES[c].v.at(-1) };
};

onmessage = async ({ data: { id, text } }) => {
  try {
    tools ||= start(); const t = await tools; let step = 0; postMessage({ id, step, of: Reader.steps });
    const clean = Reader.tidy(text), { seen, ...done } = await Reader.read(clean, { ...t, tick: () => postMessage({ id, step: ++step, of: Reader.steps }) });
    postMessage({ id, done: { ...done, text: clean } });
  } catch (e) { tools = null; postMessage({ id, fail: String(e?.message || e) }); }
};

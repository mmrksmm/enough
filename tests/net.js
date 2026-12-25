// Runs the same model with the same runtime as the page, but in Node. Nothing to install.
const fs = require('fs'), zlib = require('zlib'), path = require('path'), url = require('url');
const dir = path.join(__dirname, '../reader/'), open = f => fs.readFileSync(dir + 'model/' + f);
module.exports = async () => {
  const ort = require(dir + 'model/ort.js'), tokens = require(dir + 'tokens.js')(open('vocab.txt').toString('utf8'));
  ort.env.logLevel = 'error'; ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = zlib.gunzipSync(open('ort.wasm.gz')); ort.env.wasm.wasmPaths = url.pathToFileURL(dir + 'model/').href;
  const model = await ort.InferenceSession.create(new Uint8Array(zlib.gunzipSync(open('mobilebert.onnx.gz')))), long = a => new ort.Tensor('int64', BigInt64Array.from(a, BigInt), [1, a.length]);
  const net = async (ids, types) => { const o = await model.run({ input_ids: long(ids), attention_mask: long(ids.map(() => 1)), token_type_ids: long(types) }); return { start: o.start_logits.data, end: o.end_logits.data }; };
  return { net, tokens };
};

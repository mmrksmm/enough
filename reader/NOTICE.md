# Other people's work in this folder

| Files | What it is | Licence |
| --- | --- | --- |
| `model/mobilebert.onnx.gz` | [csarron/mobilebert-uncased-squad-v2](https://huggingface.co/csarron/mobilebert-uncased-squad-v2): MobileBERT trained to answer questions on SQuAD 2. The compact version comes from [onnx-community](https://huggingface.co/onnx-community/mobilebert-uncased-squad-v2-ONNX) and was packed with gzip here. | MIT |
| `model/vocab.txt` | The word list of the same model | MIT |
| `model/ort.js`, `model/ort-wasm-simd-threaded.mjs`, `model/ort.wasm.gz` | [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.31.1, which runs the model. The last file was packed with gzip here. | MIT, below |
| `pdf/pdf.min.mjs`, `pdf/pdf.worker.min.mjs` | [PDF.js](https://github.com/mozilla/pdf.js) 6.5.438 by Mozilla, which takes the text out of a PDF | Apache 2.0, see `pdf/LICENSE` |

`find.js`, `tokens.js`, `reader.js` and `worker.js` belong to Enough.

## ONNX Runtime

MIT License

Copyright (c) Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

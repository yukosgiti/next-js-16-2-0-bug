// > Build error occurred
// Error: Turbopack build failed with 1 errors:
// ./node_modules/fflate/lib/node.cjs:22:13
// Module not found: Can't resolve <dynamic>
//   20 | node_worker_1["default"] = Worker ? function (c, _, msg, transfer, cb) {
//   21 |     var done = false;
// > 22 |     var w = new Worker(c + workerAdd, { eval: true })
//      |             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//   23 |         .on('error', function (e) { return cb(e, null); })
//   24 |         .on('message', function (m) { return cb(null, m); })
//   25 |         .on('exit', function (c) {

import { createPdfAction } from "./create-pdf-action";



// Import trace:
//   Server Component:
//     ./node_modules/fflate/lib/node.cjs
//     ./node_modules/jspdf/dist/jspdf.node.min.js
//     ./controllers/document-generation/GenerateTrainingCertificate.ts
//     ./components/learning/generateAILearningCertificateAction.ts


/** Add your relevant code here for the issue to reproduce */
export default function Home() {
  return <button onClick={createPdfAction}>Create PDF</button>
}

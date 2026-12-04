/**
 * Streams: sending a file all at once vs. streaming it in chunks.
 * Sending all at once raises memory usage. So 50MB file served to 100 parallel request is 50x100MB.
 * Streaming helps to send chunked response hence low memory usage.
 * A normal HTTP response tells the client the total size up front with Content-Length: 35147398. 
 * With a stream, Node starts sending before it has read the whole file, so it doesn't know the size yet. 
 * It sends Transfer-Encoding: chunked instead, which tells the client: "the body comes in pieces, and each 
 * piece states its own size."
 *
 * Backpressure: disk reads are faster than the client can download, so unsent chunks would pile up in memory.
 * res.write() returns false when its buffer is full (highWaterMark, 16KB); the reader should pause and resume
 * on the "drain" event. pipe() and pipeline() handle this automatically.
 *  */
const fs = require("fs");
const path = require("path");
const { pipeline } = require('stream/promises');
const zlib = require('zlib');
const { Router } = require("express");
const measure = require("../../utils/measure");

const router = Router();

router.get("/", measure, (req, res) => {
  const filePath = path.join(__dirname, "..", "assets", "sample.txt");
  const fileStream = fs.createReadStream(filePath, 'utf-8')
  fileStream.pipe(res)
  // const fileContents= fs.readFileSync(filePath,'utf-8');
  // res.send(fileContents)
});

router.get('/zip', measure, async (req, res) => {
  const filePath = path.join(__dirname, "..", "assets", "sample.txt");


  try {
    await pipeline(fs.createReadStream(filePath, 'utf-8'),
      zlib.createGzip(), res)
  } catch (err) {
    res.status(500).send(err.message)
  }

  // const fileContents= fs.readFileSync(filePath,'utf-8');
  // const zipped = zlib.gzipSync(fileContents);
  // res.setHeader("Content-Type", "application/gzip");
  // res.setHeader("Content-Disposition", 'attachment; filename="sample.txt.gz"');

  // res.send(zipped)
})

module.exports = router;

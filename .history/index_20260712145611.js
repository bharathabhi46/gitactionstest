import express from "express";
import crypto from "crypto";
const PORT = 5000;
const app = express();
const hash = crypto.createHash("sha256").update("HelloWorld").digest("hex");
console.log(hash);
app.get("/", (req, res) => {
  res.json("Hello World");
});
const fs = require("fs");
/// this is for hashing the file and returning the hash value
// app.get('/hash-file', (req, res) => {
//   const fileBuffer = fs.readFileSync('./index.js');
//   const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
//   res.json({ fileHash: hash });
// });
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

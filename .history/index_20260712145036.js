import express from "express";
import crypto from "crypto";
const PORT = 5000;
const app = express();
const hash = crypto.createHash("sha265").update("Hello World").digest("hex");
console.log(hash);
app.get("/", (req, res) => {
  res.json("Hello World");
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

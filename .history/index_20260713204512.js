import express from "express";
import bcrypt from "bcrypt";
const PORT = 5000;
const app = express();

app.get("/", (req, res) => {
  res.json("Hello World");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

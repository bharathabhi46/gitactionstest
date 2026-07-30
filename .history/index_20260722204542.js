import express from "express";
import jwt from "jsonwebtoken";
const secretKey = "237r1a0572";
const app = express();
const PORT = 3000;
const token = jwt.sign(
  {
    userId: 123,
    username: "Bharath",
  },
  secretKey,
  { expiresIn: "1h" },
);
const decoded = jwt.verify(token, secretKey);
console.log("Decoded Token:", decoded);
app.get("/", (req, res) => {
  res.send("Hello, World!");
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

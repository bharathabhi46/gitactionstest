import express from "express";
import bcrypt from "bcrypt";
const saltRounds = 10;
const PORT = 5000;
const app = express();
const hashedPassword = await bcrypt.hash("mypassword123", saltRounds);
// console.log(hashedPassword);
const isMatch = await bcrypt.compare("mypassword123", hashedPassword);
console.log(isMatch); // true or false
app.get("/", (req, res) => {
  res.json("Hello World");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

import express from "express";
import jsonwebtoken from "jsonwebtoken";
const secretKey = "237r1a0572";
const token = jwt.sign(
  {
    userId: 123,
    username: "Bharath",
  },
  secretKey,
  { expiresIn: "1h" },
);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

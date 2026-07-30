import express from "express";
import jsonwebtoken from "jsonwebtoken";
const secretKey = "237r1a0572"; // Replace with your own secret key
const token = jwt.sign(
  {
    userId: 123, // Replace with the actual user ID
    username: "Bharath", // Replace with the actual username
  },
  secretKey,
  { expiresIn: "1h" }, // Token expires in 1 hour
);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// dummy user store
const users = [];

// SIGNUP
app.post("/signup", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Missing fields" });

  users.push({ email, password, role: "farmer" });
  res.json({ message: "Signup successful" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { email: user.email, role: user.role },
    "secretkey",
    { expiresIn: "1d" }
  );

  res.json({ token, role: user.role });
});

// PROTECTED ROUTE
app.get("/dashboard", (req, res) => {
  res.json({ message: "Protected dashboard data" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

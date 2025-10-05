const express = require("express");
const app = express();

app.use(express.json());

// --- Fake data ---
let users = [
  { id: 1, username: "owner1", role: "owner" },
  { id: 2, username: "customer1", role: "customer" }
];

let properties = [
  { id: 1, title: "2BHK Apartment", price: 5000, location: "Hyderabad", ownerId: 1 },
  { id: 2, title: "Villa", price: 15000, location: "Bangalore", ownerId: 1 }
];

// --- Routes ---
app.get("/", (req, res) => {
  res.send("🏠 Welcome to Real Estate API");
});

app.get("/properties", (req, res) => {
  res.json(properties);
});

app.post("/login", (req, res) => {
  const { username } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "Login successful", user });
});

// --- Start server ---
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});

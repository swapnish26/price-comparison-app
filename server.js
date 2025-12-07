const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// NOTE: your file in VS Code is named "product.json" (singular)
const dataPath = path.join(__dirname, "data", "product.json");

// Load product data from JSON file
function loadProducts() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

// Home route -> send index.html (for GET /)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API route -> /api/search?q=iphone
app.get("/api/search", (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  const products = loadProducts();

  const results = products.filter(p =>
    p.name.toLowerCase().includes(q)
  );

  res.json({ results });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

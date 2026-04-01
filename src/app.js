const express = require("express");
const ProductRoutes = require("./routes/ProductRoutes");

const app = express();

app.use(express.json());

app.use("/api", ProductRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Digital Store funcionando 🚀" });
});

module.exports = app;

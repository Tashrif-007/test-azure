const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Azure VM CI/CD!");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
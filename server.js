const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Node.js  32");
});

app.get("/time", (req, res) => {
  res.send("Current time: fff " + new Date().toLocaleString());
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

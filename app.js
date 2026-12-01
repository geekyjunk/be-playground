const express = require("express");
const app = express();
const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.end("Homepage");
});

app.get("/contact-us", (req, res) => {
  res.end("Contact Us");
});

app.get("/about", (req, res) => {
  res.end(`Hi ${req.query.name}`);
});


app.listen(PORT, () => console.log(`Listening on localhost:${PORT}`));


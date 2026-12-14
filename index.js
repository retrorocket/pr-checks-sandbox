const express = require("express");

const app = express();

app.get("/", (_req, res) => {
  res.send("pr-checks-sandbox is running");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

const express = require("express");
const invoices = require("./src/routes/invoices");
const users = require("./src/routes/users");

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("pr-checks-sandbox is running");
});

app.use("/invoices", invoices);
app.use("/users", users);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
  });
}

module.exports = app;

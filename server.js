const express = require("express");
const app = express();
const PORT = process.env.EXPRESS_PORT;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express!!");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

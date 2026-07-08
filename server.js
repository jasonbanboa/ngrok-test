const express = require("express");
const app = express();
const PORT = process.env.EXPRESS_PORT;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express!!");
});

app.post("/message/start", (req, res) => {
  console.log("start chatbot");
  console.log(req);
  res.json({
    version: "2.0",
    template: {
      outputs: [
        {
          simpleText: {
            text: "안녕하세요!",
          },
        },
      ],
    },
  });
});

app.post("/message", (req, res) => {
  console.log("message from chatbot");
  console.log(req.headers);
  console.log(req.body);
  res.json({
    version: "2.0",
    template: {
      outputs: [
        {
          simpleText: {
            text: "메시지",
          },
        },
      ],
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

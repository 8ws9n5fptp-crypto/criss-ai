
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("CRISS AI SERVER IS ONLINE");
});

app.post("/chat", (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Mesaj boş olamaz."
    });
  }

  res.json({
    reply: "Mesajını aldım: " + message +
      ". CRISS'in yapay zekâ bağlantısı henüz kurulmadı."
  });
});

app.listen(PORT, () => {
  console.log("CRISS server running on port " + PORT);
});


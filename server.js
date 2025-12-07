
const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());
app.use(express.static("./"));

const FILE = "feedback.json";

app.get("/feedback", (req, res) => {
  if (!fs.existsSync(FILE)) return res.json([]);
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

app.post("/feedback", (req, res) => {
  const { name, message } = req.body;
  let list = [];
  if (fs.existsSync(FILE)) list = JSON.parse(fs.readFileSync(FILE));
  list.push({ name, message });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
  res.json({ ok: true });
});

app.listen(3000, () => console.log("Server running on 3000"));

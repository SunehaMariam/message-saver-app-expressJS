const express = require("express");
const fs = require("fs");
const path = require("path");

const port = 3000;
const app = express();
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/send", (req, res) => {
  const message = req.body.message;
  const filePath = path.join(__dirname, "message.txt");

  fs.appendFileSync(filePath, message + "\n");

  res.download(filePath, "message.txt", (err) => {
    if (err) {
      console.error("Download failed:", err);
      res.status(500).send("Something went wrong!");
    }
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

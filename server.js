const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const publicDirectory = path.join(__dirname, "public");

app.disable("x-powered-by");

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(
  express.static(publicDirectory, {
    extensions: ["html"],
    index: "index.html"
  })
);

app.use((_req, res) => {
  res.status(404).send("404 - Halaman tidak ditemukan");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`7 Days Imuni Aksi berjalan di http://localhost:${PORT}`);
});

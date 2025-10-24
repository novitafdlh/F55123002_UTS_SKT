import express from "express";
import { Worker } from "worker_threads";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.post("/geometry", (req, res) => {
  const { bentuk, params } = req.body;

  if (!bentuk || !params) {
    return res.status(400).json({ error: "Bentuk dan params wajib diisi" });
  }

  const worker = new Worker(path.join(__dirname, "worker.js"));
  worker.postMessage({ bentuk, params });

  worker.on("message", (result) => {
    res.json({
      bentuk: bentuk,
      params: params,
      hasil: result, 
    });
  });

  worker.on("error", (err) => {
    res.status(500).json({ error: err.message });
  });
});

app.listen(3000, () => {
  console.log("API Server berjalan di http://localhost:3000");
});

// Node.js server: it shows your finished website (the "dist" folder) at http://localhost:3000
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, "..", "dist");
const app = express();

app.use(express.static(dist));
app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Sunsure website running at http://localhost:${PORT}`));

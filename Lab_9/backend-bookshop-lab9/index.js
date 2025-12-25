import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const dataPath = path.resolve("data/books.json");
function readBooks() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

app.get("/books", (req, res) => {
  let books = readBooks();

  const { genre, format, price } = req.query;

  if (genre) {
    books = books.filter(b => b.genre === genre);
  }

  if (format) {
    books = books.filter(b => b.format === format);
  }

  if (price) {
    if (price.includes("-")) {
      const [min, max] = price.split("-").map(Number);
      books = books.filter(b => b.price >= min && b.price <= max);
    } else if (price.endsWith("+")) {
      const min = Number(price.replace("+", ""));
      books = books.filter(b => b.price >= min);
    }
  }

  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const books = readBooks();
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});

app.listen(PORT, () => {
  console.log(`✅ REST API running on http://localhost:${PORT}`);
});

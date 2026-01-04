const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.use(express.static("public")); 


let books = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", year: 1960, pages: 324, rating: 4.9, price: 12.99, image: "https://picsum.photos/240/320?random=1" },
  { id: 2, title: "1984", author: "George Orwell", genre: "Dystopian", year: 1949, pages: 328, rating: 4.8, price: 10.49, image: "https://picsum.photos/240/320?random=2" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", year: 1925, pages: 180, rating: 4.7, price: 9.99, image: "https://picsum.photos/240/320?random=3" },
  { id: 4, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1937, pages: 310, rating: 4.9, price: 14.99, image: "https://picsum.photos/240/320?random=4"},
  { id: 5, title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1954, pages: 1178, rating: 5.0, price: 24.99, image: "https://picsum.photos/240/320?random=9"}
];

app.get("/api/books", (req, res) => res.json(books));

app.get("/api/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

app.post("/api/books", (req, res) => {
  const newBook = { id: books.length ? books[books.length-1].id + 1 : 1, ...req.body };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put("/api/books/:id", (req, res) => {
  const index = books.findIndex(b => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  books[index] = { id: books[index].id, ...req.body };
  res.json(books[index]);
});

app.delete("/api/books/:id", (req, res) => {
  const index = books.findIndex(b => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  const deleted = books.splice(index, 1);
  res.json(deleted[0]);
});

app.get("*", (req, res) => res.sendFile(__dirname + "/public/index.html"));

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));

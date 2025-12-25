const defaultBooks = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", year: 1960, pages: 324, rating: 4.9, price: 12.99, image: "https://picsum.photos/240/320?random=1" },
  { title: "1984", author: "George Orwell", genre: "Dystopian", year: 1949, pages: 328, rating: 4.8, price: 10.49, image: "https://picsum.photos/240/320?random=2" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", year: 1925, pages: 180, rating: 4.7, price: 9.99, image: "https://picsum.photos/240/320?random=3" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1937, pages: 310, rating: 4.9, price: 14.99, image: "https://picsum.photos/240/320?random=4" },
  { title: "Harry Potter", author: "J.K. Rowling", genre: "Fantasy", year: 1997, pages: 400, rating: 4.8, price: 18.99, image: "https://picsum.photos/240/320?random=5" },
  { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", year: 1813, pages: 279, rating: 4.6, price: 8.99, image: "https://picsum.photos/240/320?random=6" },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Classic", year: 1951, pages: 277, rating: 4.3, price: 11.49, image: "https://picsum.photos/240/320?random=7" },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Adventure", year: 1988, pages: 208, rating: 4.5, price: 13.49, image: "https://picsum.photos/240/320?random=8" },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1954, pages: 1178, rating: 5.0, price: 24.99, image: "https://picsum.photos/240/320?random=9" }
];

let books = JSON.parse(sessionStorage.getItem("books")) || [...defaultBooks];
let filteredBooks = [...books];

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

function renderBooks(data) {
  bookList.innerHTML = "";
  data.forEach((book, index) => {
    bookList.insertAdjacentHTML(
      "beforeend",
      `<div class="book-card">
        <img src="${book.image}" alt="${book.title}">
        <div class="book-info">
          <h3>${book.title}</h3>
          <p><b>Author:</b> ${book.author}</p>
          <p><b>Genre:</b> ${book.genre}</p>
          <p><b>Year:</b> ${book.year}</p>
          <p><b>Price:</b> $${book.price}</p>
          <p><b>Rating:</b> ${book.rating}</p>
          <button class="btn-primary" onclick="editBook(${index})">Edit</button>
        </div>
      </div>`
    );
  });
}

function editBook(index) {
  sessionStorage.setItem("editIndex", index);
  sessionStorage.setItem("books", JSON.stringify(books));
  window.location.href = "edit.html";
}

function normalize(str) {
  return str.toLowerCase().trim().replace(/\s+/g, " ");
}

searchInput.addEventListener("input", () => {
  const query = normalize(searchInput.value);
  filteredBooks = books.filter(
    (b) =>
      normalize(b.title).includes(query) ||
      normalize(b.author).includes(query)
  );
  renderBooks(filteredBooks);
});

sortSelect.addEventListener("change", () => {
  const field = sortSelect.value;
  if (field) {
    filteredBooks.sort((a, b) => {
      if (typeof a[field] === "string") {
        return a[field].localeCompare(b[field]);
      }
      return a[field] - b[field];
    });
  }
  renderBooks(filteredBooks);
});

const newBook = JSON.parse(sessionStorage.getItem("newBook"));
if (newBook) {
  books.push(newBook);
  sessionStorage.setItem("books", JSON.stringify(books));
  sessionStorage.removeItem("newBook");
}

renderBooks(books);

const books = [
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

const booksContainer = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const totalBooksElem = document.getElementById("totalBooks");
const totalPriceElem = document.getElementById("totalPrice");
const shownBooksElem = document.getElementById("shownBooks");
const shownPriceElem = document.getElementById("shownPrice");

function renderBooks(bookList) {
  booksContainer.innerHTML = "";
  bookList.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}" class="book-image">
      <div class="book-details">
        <h2>${book.title}</h2>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Genre:</strong> ${book.genre}</p>
        <p><strong>Year:</strong> ${book.year}</p>
        <p><strong>Pages:</strong> ${book.pages}</p>
        <p><strong>Rating:</strong> ⭐ ${book.rating}</p>
        <p class="price">Price: $${book.price.toFixed(2)}</p>
      </div>
    `;
    booksContainer.appendChild(card);
  });
}

function updateTotals(bookList) {
  const totalBooks = books.length;
  const totalPrice = books.reduce((sum, b) => sum + b.price, 0);
  const shownBooks = bookList.length;
  const shownPrice = bookList.reduce((sum, b) => sum + b.price, 0);

  totalBooksElem.textContent = totalBooks;
  totalPriceElem.textContent = totalPrice.toFixed(2);
  shownBooksElem.textContent = shownBooks;
  shownPriceElem.textContent = shownPrice.toFixed(2);
}

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  const sortBy = sortSelect.value;

  let filtered = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query) ||
    book.genre.toLowerCase().includes(query)
  );

  filtered.sort((a, b) => {
    if (typeof a[sortBy] === "string") {
      return a[sortBy].localeCompare(b[sortBy]);
    } else {
      return a[sortBy] - b[sortBy];
    }
  });

  renderBooks(filtered);
  updateTotals(filtered);
}

searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);

renderBooks(books);
updateTotals(books);

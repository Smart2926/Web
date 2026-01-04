const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
let books = [];
let filteredBooks = [];
async function fetchBooks() { const res = await fetch("/api/books"); books = await res.json(); filteredBooks = [...books]; renderBooks(filteredBooks); }
function renderBooks(data) { bookList.innerHTML = ""; data.forEach(book => { bookList.insertAdjacentHTML("beforeend", `<div class="book-card"><img src="${book.image}" alt="${book.title}"><div class="book-info"><h3>${book.title}</h3><p><b>Author:</b> ${book.author}</p><p><b>Genre:</b> ${book.genre}</p><p><b>Year:</b> ${book.year}</p><p><b>Price:</b> $${book.price}</p><p><b>Rating:</b> ${book.rating}</p><button class="btn-primary" onclick="editBook(${book.id})">Edit</button><button class="btn-primary" onclick="deleteBook(${book.id})">Delete</button></div></div>`); }); }
function editBook(id) { localStorage.setItem("editId", id); window.location.href = "edit.html"; }
async function deleteBook(id) { if(confirm("Are you sure you want to delete this book?")) { await fetch(`/api/books/${id}`, { method: "DELETE" }); fetchBooks(); } }
searchInput.addEventListener("input", () => { const query = searchInput.value.toLowerCase().trim(); filteredBooks = books.filter(b => b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)); renderBooks(filteredBooks); });
sortSelect.addEventListener("change", () => { const field = sortSelect.value; if(field){ filteredBooks.sort((a,b) => typeof a[field] === "string" ? a[field].localeCompare(b[field]) : a[field]-b[field]); } renderBooks(filteredBooks); });
fetchBooks();
const form = document.getElementById("editForm");
const index = localStorage.getItem("editIndex");
const books = JSON.parse(localStorage.getItem("books")) || [];

if (index === null || !books[index]) {
  alert("No book selected for editing!");
  window.location.href = "index.html";
}

const book = books[index];

form.title.value = book.title;
form.author.value = book.author;
form.genre.value = book.genre;
form.year.value = book.year;
form.pages.value = book.pages;
form.rating.value = book.rating;
form.price.value = book.price;
form.image.value = book.image;

form.addEventListener("submit", e => {
  e.preventDefault();

  books[index] = {
    title: form.title.value.trim(),
    author: form.author.value.trim(),
    genre: form.genre.value.trim(),
    year: +form.year.value,
    pages: +form.pages.value,
    rating: +form.rating.value,
    price: +form.price.value,
    image: form.image.value.trim()
  };

  localStorage.setItem("books", JSON.stringify(books));
  alert("Book updated successfully!");
  window.location.href = "index.html";
});

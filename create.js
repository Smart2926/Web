const form = document.getElementById("bookForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newBook = {
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    genre: document.getElementById("genre").value.trim(),
    year: +document.getElementById("year").value,
    pages: +document.getElementById("pages").value,
    rating: +document.getElementById("rating").value,
    price: +document.getElementById("price").value,
    image: document.getElementById("image").value.trim() || "https://picsum.photos/240/320"
  };

  if (!newBook.title || !newBook.author || !newBook.genre) {
    alert("Please fill all required fields correctly!");
    return;
  }

  const books = JSON.parse(sessionStorage.getItem("books")) || [];
  books.push(newBook);
  sessionStorage.setItem("books", JSON.stringify(books));

  alert("Book added successfully!");
  window.location.href = "index.html";
});

const API = "http://localhost:8080/api/books";

async function fetchBooks() {
  const res = await fetch(API);
  const data = await res.json();
  const tbody = document.querySelector("#booksTable tbody");
  tbody.innerHTML = "";
  data.forEach((b) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${b.id}</td>
        <td>${escapeHtml(b.title)}</td>
        <td>${escapeHtml(b.author)}</td>
        <td>${b.price}</td>
        <td>
          <button onclick="editBook(${b.id})">Edit</button>
          <button onclick="deleteBook(${b.id})">Delete</button>
        </td>
      `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(s) {
  return (s + "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        c
      ])
  );
}

document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("bookId").value;
  const payload = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    price: parseFloat(document.getElementById("price").value),
  };

  if (id) {
    // update
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } else {
    // create
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }
  clearForm();
  fetchBooks();
});

document.getElementById("cancelEdit").addEventListener("click", clearForm);

function clearForm() {
  document.getElementById("bookId").value = "";
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("price").value = "";
  document.getElementById("cancelEdit").style.display = "none";
}

async function editBook(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) {
    alert("Book not found");
    return;
  }
  const b = await res.json();
  document.getElementById("bookId").value = b.id;
  document.getElementById("title").value = b.title;
  document.getElementById("author").value = b.author;
  document.getElementById("price").value = b.price;
  document.getElementById("cancelEdit").style.display = "inline";
}

async function deleteBook(id) {
  if (!confirm("Delete this book?")) return;
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchBooks();
}

// initial load
fetchBooks();

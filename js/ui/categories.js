import { getCategories, addCategory, deleteCategory } from "../data/categories.js";

const form = document.getElementById("category-form");
const list = document.getElementById("categories-list");

function renderCategories() {
  list.innerHTML = "";

  const categories = getCategories();

  categories.forEach(cat => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span style="color:${cat.color}; font-weight:600;">
        ${cat.name}
      </span>
      <button type="button">🗑</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      if (confirm(`Supprimer la catégorie "${cat.name}" ?`)) {
        deleteCategory(cat.id);
        renderCategories();
      }
    });

    list.appendChild(li);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const category = {
    id: Date.now(),
    name: document.getElementById("cat-name").value,
    color: document.getElementById("cat-color").value
  };

  addCategory(category);
  form.reset();
  renderCategories();
});

renderCategories();

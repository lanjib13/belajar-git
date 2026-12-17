const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.querySelector(".todo-list");
const emptyState = document.querySelector("[data-empty-state]");
const contactForm = document.querySelector("[data-contact-form]");

function updateEmptyState() {
  if (emptyState && todoList) {
    emptyState.hidden = todoList.children.length > 0;
  }
}

function setupTodoItem(item) {
  const checkbox = item.querySelector('input[type="checkbox"]');
  const deleteButton = item.querySelector(".delete-btn");

  item.classList.toggle("completed", checkbox.checked);

  checkbox.addEventListener("change", function () {
    item.classList.toggle("completed", checkbox.checked);
  });

  deleteButton.addEventListener("click", function () {
    item.remove();
    updateEmptyState();
  });
}

document.querySelectorAll(".todo-list li").forEach(function (item) {
  setupTodoItem(item);
});
updateEmptyState();

if (todoForm && todoInput && todoList) {
  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();
    if (!taskText) return;

    const item = document.createElement("li");
    item.className = "todo-item";

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = taskText;

    label.append(checkbox, text);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Hapus";
    deleteButton.setAttribute("aria-label", `Hapus tugas: ${taskText}`);

    item.append(label, deleteButton);
    todoList.appendChild(item);
    setupTodoItem(item);
    updateEmptyState();

    todoForm.reset();
    todoInput.focus();
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    contactForm.querySelector(".form-status").textContent =
      "Pesan belum dikirim karena form ini belum terhubung ke layanan pengiriman.";
  });
}

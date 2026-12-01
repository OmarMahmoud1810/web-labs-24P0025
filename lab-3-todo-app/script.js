// ---------- DOM ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const countEl = document.getElementById("count");
const filtersEl = document.getElementById("filters");
const clearCompletedBtn = document.getElementById("clear-completed");
const clearAllBtn = document.getElementById("clear-all");

// ---------- State ----------
let todos = JSON.parse(localStorage.getItem("todos") || "[]");
let filter = "all";

const save = () => localStorage.setItem("todos", JSON.stringify(todos));

// ---------- Logic ----------
function addTodo(text) {
  todos.push({ id: Date.now(), text, done: false });
  update();
}

function toggleTodo(id) {
  const t = todos.find((t) => t.id === id);
  if (t) t.done = !t.done;
  update();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  update();
}

function editTodo(id, text) {
  const trimmed = text.trim();
  if (!trimmed) return deleteTodo(id);
  const t = todos.find((t) => t.id === id);
  if (t) t.text = trimmed;
  update();
}

function visibleTodos() {
  if (filter === "active") return todos.filter((t) => !t.done);
  if (filter === "completed") return todos.filter((t) => t.done);
  return todos;
}

// ---------- Render ----------
function render() {
  listEl.innerHTML = "";
  const items = visibleTodos();

  if (items.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "Nothing here yet.";
    listEl.appendChild(li);
  }

  items.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "item" + (todo.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = todo.text;
    span.addEventListener("dblclick", () => startEdit(li, span, todo));

    const del = document.createElement("button");
    del.className = "delete";
    del.title = "Delete";
    del.textContent = "🗑️";
    del.addEventListener("click", () => deleteTodo(todo.id));

    li.append(checkbox, span, del);
    listEl.appendChild(li);
  });

  const left = todos.filter((t) => !t.done).length;
  countEl.textContent = `${left} item${left === 1 ? "" : "s"} left`;
}

function startEdit(li, span, todo) {
  const editor = document.createElement("input");
  editor.className = "edit-input";
  editor.value = todo.text;
  li.replaceChild(editor, span);
  editor.focus();
  editor.select();

  let finished = false;
  const finish = (commit) => {
    if (finished) return;
    finished = true;
    commit ? editTodo(todo.id, editor.value) : render();
  };

  editor.addEventListener("keydown", (e) => {
    if (e.key === "Enter") finish(true);
    if (e.key === "Escape") finish(false);
  });
  editor.addEventListener("blur", () => finish(true));
}

function update() {
  save();
  render();
}

// ---------- Events ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = "";
});

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filter = btn.dataset.filter;
  document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
  render();
});

clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.done);
  update();
});

clearAllBtn.addEventListener("click", () => {
  todos = [];
  update();
});

render();

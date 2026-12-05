// =========================================================
// To-Do App — Oasis Infobyte · Level 2 · Task 3
// Tasks are kept in an array, drawn on the page by render(),
// and saved to localStorage after every change.
// =========================================================

// ---------- 1. Elements ----------
const form           = document.getElementById("taskForm");
const input          = document.getElementById("taskInput");
const formError      = document.getElementById("formError");
const pendingList    = document.getElementById("pendingList");
const completedList  = document.getElementById("completedList");
const pendingCount   = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const pendingEmpty   = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");

const STORAGE_KEY = "oibsip-todo-tasks";

// ---------- 2. State ----------
// Each task: { id, text, completed, createdAt, completedAt }
let tasks = loadTasks();
let editingId = null;          // id of the task being edited, if any

// ---------- 3. localStorage ----------
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];                 // storage blocked or data broken: start empty
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    // Storage may be full or disabled; the app still works for this session
  }
}

// ---------- 4. Helpers ----------
function formatTime(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function plural(count, word) {
  return count + " " + word;
}

// Build one <li> for a task (createElement + textContent keeps user text safe)
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task" + (task.completed ? " completed" : "");
  li.dataset.id = task.id;

  // Checkbox: mark complete / pending
  const check = document.createElement("input");
  check.type = "checkbox";
  check.className = "task-check";
  check.checked = task.completed;
  check.dataset.action = "toggle";
  check.setAttribute("aria-label", task.completed ? "Mark as pending" : "Mark as complete");

  // Text (or an edit field when editing)
  const body = document.createElement("div");
  body.className = "task-body";

  if (task.id === editingId) {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.text;
    editInput.maxLength = 120;
    editInput.setAttribute("aria-label", "Edit task");
    body.appendChild(editInput);
  } else {
    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    body.appendChild(text);
  }

  const time = document.createElement("span");
  time.className = "task-time";
  time.textContent = task.completed
    ? "Completed " + formatTime(task.completedAt)
    : "Added " + formatTime(task.createdAt);
  body.appendChild(time);

  // Action buttons
  const actions = document.createElement("div");
  actions.className = "task-actions";

  if (task.id === editingId) {
    actions.appendChild(makeButton("Save", "save", "btn-save"));
    actions.appendChild(makeButton("Cancel", "cancel"));
  } else {
    actions.appendChild(makeButton("Edit", "edit"));
    actions.appendChild(makeButton("Delete", "delete", "btn-delete"));
  }

  li.append(check, body, actions);
  return li;
}

function makeButton(label, action, extraClass) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-small" + (extraClass ? " " + extraClass : "");
  button.textContent = label;
  button.dataset.action = action;
  return button;
}

// ---------- 5. Render ----------
function render() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  const pending = tasks.filter(function (t) { return !t.completed; });
  const completed = tasks.filter(function (t) { return t.completed; });

  pending.forEach(function (t) { pendingList.appendChild(createTaskElement(t)); });
  completed.forEach(function (t) { completedList.appendChild(createTaskElement(t)); });

  pendingCount.textContent = plural(pending.length, "pending");
  completedCount.textContent = plural(completed.length, "completed");

  pendingEmpty.hidden = pending.length > 0;
  completedEmpty.hidden = completed.length > 0;

  // Put the cursor in the edit field when editing starts
  const editInput = document.querySelector(".edit-input");
  if (editInput) {
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }
}

// ---------- 6. Actions ----------
function addTask(text) {
  tasks.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),   // unique id
    text: text,
    completed: false,
    createdAt: Date.now(),
    completedAt: null,
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find(function (t) { return t.id === id; });
  if (!task) return;
  task.completed = !task.completed;
  task.completedAt = task.completed ? Date.now() : null;
  if (editingId === id) editingId = null;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (t) { return t.id !== id; });
  if (editingId === id) editingId = null;
  saveTasks();
  render();
}

function startEdit(id) {
  editingId = id;
  render();
}

function saveEdit(id) {
  const field = document.querySelector('.task[data-id="' + id + '"] .edit-input');
  const newText = field ? field.value.trim() : "";
  const task = tasks.find(function (t) { return t.id === id; });

  if (task && newText !== "") {
    task.text = newText;        // an empty edit keeps the old text
    saveTasks();
  }
  editingId = null;
  render();
}

function cancelEdit() {
  editingId = null;
  render();
}

// ---------- 7. Event listeners ----------
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    formError.textContent = "Please type a task before adding it.";
    input.classList.add("invalid");
    input.focus();
    return;
  }

  formError.textContent = "";
  input.classList.remove("invalid");
  input.value = "";
  addTask(text);
  input.focus();
});

input.addEventListener("input", function () {
  formError.textContent = "";
  input.classList.remove("invalid");
});

// One listener per list handles every button and checkbox inside it
function handleListClick(event) {
  const control = event.target.closest("[data-action]");
  if (!control) return;

  const id = control.closest(".task").dataset.id;
  const action = control.dataset.action;

  if (action === "toggle") toggleTask(id);
  else if (action === "edit") startEdit(id);
  else if (action === "delete") deleteTask(id);
  else if (action === "save") saveEdit(id);
  else if (action === "cancel") cancelEdit();
}

// Enter saves and Escape cancels while editing
function handleListKeydown(event) {
  if (!event.target.classList.contains("edit-input")) return;
  const id = event.target.closest(".task").dataset.id;

  if (event.key === "Enter") saveEdit(id);
  else if (event.key === "Escape") cancelEdit();
}

[pendingList, completedList].forEach(function (list) {
  list.addEventListener("click", handleListClick);
  list.addEventListener("keydown", handleListKeydown);
});

// ---------- 8. Start ----------
render();
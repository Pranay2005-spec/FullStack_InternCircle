// Simple task manager - data lives in localStorage
let tasks = load();
let filter = "all"; // all | active | done

// DOM refs
const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clear-completed");
const filterBtns = document.querySelectorAll(".filter-btn");

// --- storage ---
function load() {
  try {
    const raw = localStorage.getItem("tasks");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("localStorage parse failed, resetting");
    return [];
  }
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// --- render ---
function render() {
  const visible = tasks.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  list.innerHTML = "";
  visible.forEach(t => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = t.id;
    if (t.done) li.classList.add("done");

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = t.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggle = document.createElement("button");
    toggle.className = "task-btn toggle";
    toggle.dataset.action = "toggle";
    toggle.textContent = t.done ? "Undo" : "Done";
    toggle.setAttribute("aria-label", t.done ? "Mark as active" : "Mark as done");

    const del = document.createElement("button");
    del.className = "task-btn delete";
    del.dataset.action = "delete";
    del.textContent = "Delete";
    del.setAttribute("aria-label", "Delete task");

    actions.append(toggle, del);
    li.append(label, actions);
    list.append(li);
  });

  // counter (always based on full list)
  const left = tasks.filter(t => !t.done).length;
  count.textContent = `${left} ${left === 1 ? "item" : "items"} left`;

  // active filter button
  filterBtns.forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });
}

// --- events ---
form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, done: false });
  input.value = "";
  save();
  render();
});

// one listener for the whole list (delegation)
list.addEventListener("click", e => {
  const action = e.target.dataset.action;
  if (!action) return;

  const li = e.target.closest(".task-item");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (action === "delete") {
    tasks = tasks.filter(t => t.id !== id);
  } else if (action === "toggle") {
    const task = tasks.find(t => t.id === id);
    if (task) task.done = !task.done;
  }

  save();
  render();
});

// filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    render();
  });
});

// clear completed
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

// init
render();
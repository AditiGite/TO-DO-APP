let taskInput = document.getElementById("taskInput");
let dateInput = document.getElementById("dateInput");
let priority = document.getElementById("priority");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let search = document.getElementById("search");
let filterBtns = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let searchText = "";

// Save
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render
function render() {
  taskList.innerHTML = "";

  let filtered = tasks.filter(t => {
    let matchFilter =
      currentFilter === "all" ||
      (currentFilter === "active" && !t.completed) ||
      (currentFilter === "completed" && t.completed);

    let matchSearch = t.text.toLowerCase().includes(searchText);

    return matchFilter && matchSearch;
  });

  filtered.forEach((t, i) => {
    let li = document.createElement("li");

    li.classList.add(`priority-${t.priority}`);

    li.innerHTML = `
      <div class="task-top">
        <span contenteditable="true" onblur="editText(${i}, this)" class="${t.completed ? "completed" : ""}">
          ${t.text}
        </span>
        <small>${t.date || ""}</small>
      </div>

      <div class="actions">
        <button onclick="toggle(${i})">✔</button>
        <button class="edit" onclick="deleteTask(${i})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  save();
}

// Add task
addBtn.onclick = () => {
  if (!taskInput.value.trim()) return;

  tasks.push({
    text: taskInput.value,
    date: dateInput.value,
    priority: priority.value,
    completed: false
  });

  taskInput.value = "";
  dateInput.value = "";
  render();
};

// Toggle complete
function toggle(i) {
  tasks[i].completed = !tasks[i].completed;
  render();
}

// Delete
function deleteTask(i) {
  tasks.splice(i, 1);
  render();
}

// Edit inline
function editText(i, el) {
  tasks[i].text = el.innerText;
  render();
}

// Filter
filterBtns.forEach(btn => {
  btn.onclick = () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  };
});

// Search
search.addEventListener("input", e => {
  searchText = e.target.value.toLowerCase();
  render();
});

// Initial render
render();
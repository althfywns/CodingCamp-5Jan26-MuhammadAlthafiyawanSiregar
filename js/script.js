const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const todoBody = document.getElementById("todoBody");
const emptyState = document.getElementById("emptyState");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterStatus = document.getElementById("filterStatus");

function updateEmptyState() {
  emptyState.style.display = todoBody.children.length === 0 ? "block" : "none";
}

function saveTasks() {
  const rows = document.querySelectorAll("#todoBody tr");
  const tasks = [];

  rows.forEach(row => {
    tasks.push({
      task: row.querySelector(".task-text").textContent,
      date: row.children[1].textContent,
      status: row.querySelector(".status").textContent
    });
  });

  localStorage.setItem("todos", JSON.stringify(tasks));
}

function addTaskToTable(task, date, status = "Pending") {
  const tr = document.createElement("tr");

  if (status === "Completed") {
    tr.classList.add("completed");
  }

  tr.innerHTML = `
    <td class="task-text">${task}</td>
    <td>${date}</td>
    <td class="status">${status}</td>
    <td>
      <button class="edit-btn" title="Edit">
        <i class="fa-solid fa-pen"></i>
      </button>
      ${status === "Pending" ? `
      <button class="done-btn" title="Done">
        <i class="fa-solid fa-check"></i>
      </button>` : ``}
      <button class="delete-btn" title="Delete">
        <i class="fa-solid fa-trash"></i>
      </button>
    </td>
  `;

  todoBody.appendChild(tr);
}

function loadTasks() {
  const data = localStorage.getItem("todos");
  if (!data) return;

  const tasks = JSON.parse(data);
  tasks.forEach(t => addTaskToTable(t.task, t.date, t.status));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value || "-";
  if (task === "") return;

  addTaskToTable(task, date, "Pending");

  taskInput.value = "";
  dateInput.value = "";

  saveTasks();
  updateEmptyState();
});

todoBody.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const row = btn.closest("tr");
  if (!row) return;

  if (btn.classList.contains("delete-btn")) {
    row.remove();
  }

  if (btn.classList.contains("done-btn")) {
    const status = row.querySelector(".status");
    status.textContent = "Completed";
    row.classList.add("completed");
    btn.remove();
  }

  if (btn.classList.contains("edit-btn")) {
    const taskCell = row.querySelector(".task-text");
    const newTask = prompt("Edit task:", taskCell.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      taskCell.textContent = newTask.trim();
    }
  }

  saveTasks();
  updateEmptyState();
});

deleteAllBtn.addEventListener("click", function () {
  todoBody.innerHTML = "";
  localStorage.removeItem("todos");
  updateEmptyState();
});

filterStatus.addEventListener("change", function () {
  const value = this.value;
  const rows = todoBody.querySelectorAll("tr");

  rows.forEach(row => {
    const status = row.querySelector(".status").textContent.toLowerCase();
    if (value === "all" || status === value) row.style.display = "";
    else row.style.display = "none";
  });
});

loadTasks();
updateEmptyState();

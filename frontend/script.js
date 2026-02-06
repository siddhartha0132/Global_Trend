const API = "http://localhost:5000/tasks";
const taskList = document.getElementById("taskList");

// FETCH TASKS
async function fetchTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${task.title}</b> - ${task.description}
      <span> [${task.status}] </span>

      <button onclick="toggleStatus('${task._id}', '${task.status}')">
        ${task.status === "Pending" ? "Mark Done" : "Mark Pending"}
      </button>

      <button onclick="editTask('${task._id}', '${task.title}', '${task.description}')">
        Edit
      </button>

      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

// TOGGLE STATUS
async function toggleStatus(id, status) {
  const newStatus = status === "Pending" ? "Done" : "Pending";

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  });

  fetchTasks();
}

// EDIT TASK (TITLE + DESCRIPTION)
async function editTask(id, oldTitle, oldDescription) {
  const newTitle = prompt("Update Title:", oldTitle);
  const newDescription = prompt("Update Description:", oldDescription);

  if (!newTitle || !newDescription) return;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle,
      description: newDescription
    })
  });

  fetchTasks();
}

// DELETE TASK
async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTasks();
}

// ADD TASK
document.getElementById("taskForm").addEventListener("submit", async e => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description,
      status: "Pending"
    })
  });

  e.target.reset();
  fetchTasks();
});

// INITIAL LOAD
fetchTasks();

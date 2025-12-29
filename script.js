const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");
const card = document.getElementById("card");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let dragIndex = null;

/* ADD TASK */
function addTask() {
    if (!taskInput.value) return;

    tasks.push({
        text: taskInput.value,
        priority: prioritySelect.value,
        completed: false,
        time: new Date().toLocaleString()
    });

    taskInput.value = "";
    save();
}

/* RENDER TASKS */
function render() {
    taskList.innerHTML = "";
    let completed = 0;

    tasks.forEach((task, index) => {
        if (
            (filter === "active" && task.completed) ||
            (filter === "completed" && !task.completed)
        ) return;

        if (task.completed) completed++;

        const li = document.createElement("li");
        li.draggable = true;

        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>
                <span class="dot ${task.priority}"></span>
                ${task.text}
                <br><small>${task.time}</small>
            </span>
            <div>
                <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleTask(${index})">
                <button onclick="editTask(${index})">edit</button>
                <button onclick="deleteTask(${index})">delete</button>
            </div>
        `;

        /* DRAG EVENTS */
        li.addEventListener("dragstart", () => dragIndex = index);
        li.addEventListener("dragover", e => e.preventDefault());
        li.addEventListener("drop", () => dropTask(index));

        taskList.appendChild(li);
    });

    count.textContent = `Total: ${tasks.length} | Completed: ${completed}`;
}

/* DRAG & DROP LOGIC */
function dropTask(dropIndex) {
    const dragged = tasks[dragIndex];
    tasks.splice(dragIndex, 1);
    tasks.splice(dropIndex, 0, dragged);
    save();
}

/* TASK ACTIONS */
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    save();
}

function editTask(i) {
    const updated = prompt("Edit task", tasks[i].text);
    if (updated) {
        tasks[i].text = updated;
        save();
    }
}

function deleteTask(i) {
    tasks.splice(i, 1);
    save();
}

function clearAll() {
    if (confirm("Clear all tasks?")) {
        tasks = [];
        save();
    }
}

function setFilter(f) {
    filter = f;
    render();
}

function toggleTheme() {
    card.classList.toggle("dark");
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    render();
}

render();

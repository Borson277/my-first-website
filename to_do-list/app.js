
// Select HTML elements
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Storage name
const STORAGE_KEY = "borson-todo-tasks";

// Load saved tasks
function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
        return [];
    }

    try {
        const tasks = JSON.parse(savedTasks);

        return Array.isArray(tasks) ? tasks : [];

    } catch (error) {
        console.log("Could not load saved tasks:", error);
        return [];
    }
}

let tasks = loadTasks();

// Save tasks
function saveTasks() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );
}

// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";

        // Delete task
        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();

        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });
}

// Add new task
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";
});

// Show saved tasks when page opens
renderTasks();
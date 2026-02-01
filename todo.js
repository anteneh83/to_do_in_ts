var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
// DOM Elements
var inputBox = document.getElementById("input-box");
var listContainer = document.getElementById("list-container");
// Todo list array
var todos = [];
// Add a new task
function addTask() {
    if (inputBox.value.trim() === "") {
        alert("You must write something");
        return;
    }
    var newTodo = {
        id: Date.now(),
        text: inputBox.value,
        completed: false
    };
    todos.push(newTodo);
    inputBox.value = "";
    saveData();
    displayTasks();
}
// Display tasks
function displayTasks() {
    listContainer.innerHTML = "";
    todos.forEach(function (todo) {
        var li = document.createElement("li");
        li.textContent = todo.text;
        if (todo.completed) {
            li.classList.add("checked");
        }
        // Toggle complete
        li.addEventListener("click", function () {
            toggleTask(todo.id);
        });
        // Delete button
        var span = document.createElement("span");
        span.innerHTML = "\u00d7";
        span.addEventListener("click", function (e) {
            e.stopPropagation();
            deleteTask(todo.id);
        });
        li.appendChild(span);
        listContainer.appendChild(li);
    });
}
// Toggle task completion
function toggleTask(id) {
    todos = todos.map(function (todo) {
        return todo.id === id ? __assign(__assign({}, todo), { completed: !todo.completed }) : todo;
    });
    saveData();
    displayTasks();
}
// Delete task
function deleteTask(id) {
    todos = todos.filter(function (todo) { return todo.id !== id; });
    saveData();
    displayTasks();
}
// Save to localStorage
function saveData() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
// Load from localStorage
function loadData() {
    var storedData = localStorage.getItem("todos");
    if (storedData) {
        todos = JSON.parse(storedData);
        displayTasks();
    }
}
// Load tasks on startup
loadData();

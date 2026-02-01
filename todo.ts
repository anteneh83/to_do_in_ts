// Interface for a Todo item
interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

// DOM Elements
const inputBox = document.getElementById("input-box") as HTMLInputElement;
const listContainer = document.getElementById("list-container") as HTMLUListElement;

// Todo list array
let todos: TodoItem[] = [];

// Add a new task
function addTask(): void {
    if (inputBox.value.trim() === "") {
        alert("You must write something");
        return;
    }

    const newTodo: TodoItem = {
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
function displayTasks(): void {
    listContainer.innerHTML = "";

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.textContent = todo.text;

        if (todo.completed) {
            li.classList.add("checked");
        }

        // Toggle complete
        li.addEventListener("click", () => {
            toggleTask(todo.id);
        });

        // Delete button
        const span = document.createElement("span");
        span.innerHTML = "\u00d7";
        span.addEventListener("click", (e: MouseEvent) => {
            e.stopPropagation();
            deleteTask(todo.id);
        });

        li.appendChild(span);
        listContainer.appendChild(li);
    });
}

// Toggle task completion
function toggleTask(id: number): void {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveData();
    displayTasks();
}

// Delete task
function deleteTask(id: number): void {
    todos = todos.filter(todo => todo.id !== id);
    saveData();
    displayTasks();
}

// Save to localStorage
function saveData(): void {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Load from localStorage
function loadData(): void {
    const storedData = localStorage.getItem("todos");
    if (storedData) {
        todos = JSON.parse(storedData) as TodoItem[];
        displayTasks();
    }
}

// Load tasks on startup
loadData();

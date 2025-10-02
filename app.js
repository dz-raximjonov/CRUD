let todos = [];
let updateId = null;

const todoInput = document.getElementById("todoInput")
const todoButton = document.getElementById("todoButton")
const todoList = document.getElementById("todoList")


todoButton.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTodo();
})

window.addEventListener("DOMContentLoaded", () => {
    renderTodos()
})

function addTodo() {
    const todoText = todoInput.value;


    if (todoText.trim() === "") {
        alert("Hech narsa kiritilmagan");
        return;
    }

    if (updateId) {
        updated(updateId, todoText)
    } else {
        todos.push(
            {
                id: Date.now(),
                text: todoText,
                isCompleted: true
            }
        )
    }
    renderTodos()
    todoInput.value = ""
}

function toggleTodo(id) {
    todos = todos.map((todo) => todo.id === id ? {
        ...todo,
        isCompleted: !todo.isCompleted
    } : todo)

    renderTodos();
}

function editTodo(id) {
    updateId = id;
    todoButton.innerHTML = "Edit";
    todoInput.value = todos.find((todo) => todo.id === id).text;

}

function updated(id, newText) {
    todos = todos.map((todo) => todo.id === id ? {
        ...todo,
        text: newText
    } : todo)
    renderTodos();
    todoButton.innerHTML = "Add Task";
    updateId = null;
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos()
}

function renderTodos() {
    if (todos.length === 0) {
        todoList.innerHTML = `Hech narsa topilmadi`
        return;
    }
    todoList.innerHTML = todos.map((todo) => {
        return (`
             <li class="flex justify-between items-center mb-2 p-2 border-b border-gray-300">
                <i class="fa-regular ${todo.isCompleted ? 'fa-square' : 'fa-square-check'}  text-black"
                    onclick="toggleTodo(${todo.id})"></i>
                <span class="${todo.isCompleted ? '' : 'line-through text-gray-500'}">${todo.text}</span>
                <div>
                    <button class="bg-yellow-300 text-white py-1 px-4 rounded" onclick="editTodo(${todo.id})">edit</button>
                    <button class="bg-red-500 text-white p-1 rounded" onclick="deleteTodo(${todo.id})">Remove</button>
                </div>
            </li>
            `)
    })
}
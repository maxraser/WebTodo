import "./style.css";

const addTodoButton: HTMLElement = document.getElementById("add-todo-button")!;
const todoElements: HTMLElement = document.getElementById("todo-elements")!;
const todoInput: HTMLInputElement = document.querySelector("#todo-input")!;
const error: HTMLElement = document.getElementById("error-message")!;

function addToDo() {
  const text = todoInput.value.trim();
  if (text === "") {
    error.textContent = "Error";
  } else {
    const list = document.createElement("li");
    list.textContent = todoInput.value;
    todoElements.appendChild(list);
    error.textContent = "";
  }
}
addTodoButton.addEventListener("click", addToDo);
todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addToDo();
  }
});

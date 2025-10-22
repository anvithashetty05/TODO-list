const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

function savetodo() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function createtodonode(todo, index) {
  const li = document.createElement("li");
  // checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    todotext.style.textDecoration = todo.completed ? "line-through" : "";
    savetodo();
  });

  const todotext = document.createElement("span");
  todotext.textContent = todo.text;
  if (todo.completed) {
    todotext.style.textDecoration = "line-through";
  }
  todotext.addEventListener("dblclick", () => {
    const newtext = prompt("Edit todo", todo.text);
    if (newtext !== null) {
      todo.text = newtext.trim();
      todotext.textContent = todo.text;
      savetodo();
    }
  });
  const deletebtn = document.createElement("button");
  deletebtn.innerHTML = "DELETE";
  deletebtn.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    savetodo();
  });
  li.appendChild(checkbox);
  li.appendChild(todotext);
  li.appendChild(deletebtn);
  return li;
}
function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const node = createtodonode(todo, index);
    list.appendChild(node);
  });
}

function addtodo() {
    const text = input.value.trim()
    if (!text) {
        return
    }
    todos.push({ text: text, completed: false })
    input.value = '';
    render();
    savetodo();
}
    
    addBtn.addEventListener("click", addtodo);
    input.addEventListener("keydown", (e) => {
        if (e.key == "Enter") {
            addtodo();
        }
    })

render();
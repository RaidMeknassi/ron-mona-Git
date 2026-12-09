const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const footer = document.querySelector("footer");

let tasks;
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch {
  tasks = [];
}
let filter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  const visible = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });
  visible.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.classList.add("done");
    li.dataset.id = task.id;
    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "x";
    li.append(del);
    list.append(li);
  });
  const left = tasks.filter((t) => !t.done).length;
  count.textContent = `${left} items left`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ id: Date.now(), text: text, done: false });
  save();
  input.value = "";
  render();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.closest(".delete")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  }
  save();
  render();
});

footer.addEventListener("click", (e) => {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  render();
});

render();

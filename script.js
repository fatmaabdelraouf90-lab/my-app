/* ---------- To-Do + localStorage ---------- */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      tasks.splice(i, 1);
      save();
      render();
    };

    li.appendChild(del);
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push(input.value.trim());
  input.value = "";
  save();
  render();
}

render();

/* ---------- Navbar on scroll ---------- */
window.addEventListener("scroll", () => {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 50);
});
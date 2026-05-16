document.addEventListener("DOMContentLoaded", function () {

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// ADD TASK
addTaskBtn.addEventListener("click", function () {

  const taskText = taskInput.value;

  if (taskText === "") {
    alert("Please Enter a Task!");
    return;
  }

  const li = createTaskElement(taskText, false);

  taskList.appendChild(li);

  saveTasks();

  taskInput.value = "";

});

// ENTER KEY
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTaskBtn.click();
  }
});

// CREATE TASK
function createTaskElement(text, completed) {

  const li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${text}</span>
    <div class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  const deleteBtn = li.querySelector(".delete-btn");
  const editBtn = li.querySelector(".edit-btn");
  const taskSpan = li.querySelector(".task-text");

  // DELETE
  deleteBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  // EDIT
  editBtn.addEventListener("click", function () {

    const newText = prompt("Edit task:", taskSpan.textContent);

    if (newText !== null && newText.trim() !== "") {
      taskSpan.textContent = newText;
      saveTasks();
    }

  });

  // COMPLETE
  taskSpan.addEventListener("click", function () {
    li.classList.toggle("completed");
    saveTasks();
  });

  if (completed) {
    li.classList.add("completed");
  }

  return li;
}

// SAVE
function saveTasks() {

  const tasks = [];

  document.querySelectorAll("#taskList li").forEach(function (li) {

    tasks.push({
      text: li.querySelector(".task-text").textContent,
      completed: li.classList.contains("completed")
    });

  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

}

// LOAD
function loadTasks() {

  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach(task => {
    const li = createTaskElement(task.text, task.completed);
    taskList.appendChild(li);
  });

}

// FILTER
const filterBtns = document.querySelectorAll("[data-filter]");

filterBtns.forEach(btn => {

  btn.addEventListener("click", function () {

    const filter = this.dataset.filter;
    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {

      const isCompleted = task.classList.contains("completed");

      if (filter === "all") task.style.display = "flex";
      if (filter === "active") task.style.display = isCompleted ? "none" : "flex";
      if (filter === "completed") task.style.display = isCompleted ? "flex" : "none";

    });

  });

});

// INIT
loadTasks();

});
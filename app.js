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

  createTask(taskText, false);

  saveTasks();

  taskInput.value = "";

});

// ENTER KEY
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTaskBtn.click();
  }
});

// CREATE TASK FUNCTION
function createTask(text, completed) {

  const li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${text}</span>
    <button class="delete-btn">Delete</button>
  `;

  const deleteBtn = li.querySelector(".delete-btn");
  const taskSpan = li.querySelector(".task-text");

  // DELETE
  deleteBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  // COMPLETE TOGGLE
  taskSpan.addEventListener("click", function () {
    li.classList.toggle("completed");
    saveTasks();
  });

  if (completed) {
    li.classList.add("completed");
  }

  taskList.appendChild(li);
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
    createTask(task.text, task.completed);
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
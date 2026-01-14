document.addEventListener("DOMContentLoaded", function () {
  const toDoInput = document.getElementById("todo-input");

  const addTaskButton = document.getElementById("add-task-btn");

  const toDoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => {
    renderTask(task);
  });

  addTaskButton.addEventListener("click", () => {
    const taskText = toDoInput.value.trim();

    if (taskText == "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    toDoInput.value = ""; //CLear Input
    console.log(tasks);
  });

  function renderTask(task) {
    //   console.log(task);
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.innerHTML = `
  <span>${task.text}</span>  
  <button>Delete</button>`;
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        return;
      }
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTasks();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); //prevent toggling firing
      tasks = tasks.filter((t) => {
        return t.id !== task.id;
      });

      li.remove();
      saveTasks();
    });

    toDoList.appendChild(li);
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});

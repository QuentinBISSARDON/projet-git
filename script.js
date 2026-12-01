const create = document.querySelector("#create")
const input = document.querySelector("#task")
const container = document.querySelector(".container")
const tasks = document.querySelectorAll("#tasks")
const boxNb = document.querySelector("#nb")
const delTask = document.querySelector("#del")
const delAll = document.querySelector("#delAll")


create.addEventListener("click", function () {
    const newTask = input.value;
    if (newTask === "") {
        alert("Veuillez entrer une tâche svp");
        return;
    }

    const taskBox = document.createElement("div");
    taskBox.classList.add("taskBox");
    taskBox.textContent = newTask;

    const del = document.createElement("button");
    del.classList.add("del");
    del.textContent = "X";

    del.addEventListener("click", function () {
        taskBox.remove();
    });

    taskBox.appendChild(del);
    container.appendChild(taskBox);
    input.value = "";
});


delAll.addEventListener("click", function () {
    const taskBoxes = document.querySelectorAll(".taskBox");
    taskBoxes.forEach(function (box) {
        box.remove();
    });
});

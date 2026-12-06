const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Mengambil data dari localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Menyimpan data
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Menampilkan semua tugas
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Tombol selesai
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Batal" : "Selesai";

        completeButton.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });

        // Tombol hapus
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

// Menambahkan tugas
function addTask() {
    const taskText = taskInput.value.trim();

    // Validasi tugas kosong
    if (taskText === "") {
        message.textContent = "Tugas tidak boleh kosong!";
        return;
    }

    message.textContent = "";

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

// Event tombol tambah
addButton.addEventListener("click", addTask);

// Event tombol Enter
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Menampilkan tugas saat halaman dibuka
displayTasks();
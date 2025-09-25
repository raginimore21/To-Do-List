// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const allBtn = document.getElementById('allBtn');
const completedBtn = document.getElementById('completedBtn');
const pendingBtn = document.getElementById('pendingBtn');
const prioritySelect = document.getElementById('prioritySelect');
const dueDateInput = document.getElementById('dueDate');
const progressBar = document.getElementById('progressBar');
const darkModeToggle = document.getElementById('darkModeToggle');

// Load tasks
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render tasks
function renderTasks(filter = 'all') {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    if(filter === 'completed') filteredTasks = tasks.filter(t => t.completed);
    if(filter === 'pending') filteredTasks = tasks.filter(t => !t.completed);

    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.dataset.priority = task.priority;
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTask(${index})">
            <span>${task.name} ${task.dueDate ? `(Due: ${task.dueDate})` : ''}</span>
            <button class="edit" onclick="editTask(${index})">Edit</button>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
        `;
        taskList.appendChild(li);
    });

    updateProgressBar();
}

// Add task
addBtn.addEventListener('click', () => {
    const name = taskInput.value.trim();
    const priority = prioritySelect.value;
    const dueDate = dueDateInput.value;

    if(name === '') {
        alert("Task cannot be empty!");
        return;
    }

    tasks.push({ name, completed: false, priority, dueDate });
    taskInput.value = '';
    dueDateInput.value = '';
    saveTasks();
    renderTasks();
});

// Toggle task completed
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Edit task
function editTask(index) {
    const newName = prompt("Edit task name:", tasks[index].name);
    if(newName !== null && newName.trim() !== '') {
        tasks[index].name = newName.trim();
        saveTasks();
        renderTasks();
    }
}

// Delete task
function deleteTask(index) {
    if(confirm(`Delete task "${tasks[index].name}"?`)) {
        tasks.splice(index,1);
        saveTasks();
        renderTasks();
    }
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Filter buttons
allBtn.addEventListener('click', () => renderTasks('all'));
completedBtn.addEventListener('click', () => renderTasks('completed'));
pendingBtn.addEventListener('click', () => renderTasks('pending'));

// Progress Bar
function updateProgressBar() {
    if(tasks.length === 0) {
        progressBar.style.width = '0%';
        return;
    }
    const completedTasks = tasks.filter(t => t.completed).length;
    const percent = (completedTasks / tasks.length) * 100;
    progressBar.style.width = percent + '%';
}

// Dark Mode
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Initial render
renderTasks();

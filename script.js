// Get references to DOM elements
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const btnAll = document.getElementById('btn-all');
const btnActive = document.getElementById('btn-active');
const btnCompleted = document.getElementById('btn-completed');
const btnClear = document.getElementById('btn-clear'); 

// Initialize tasks array and current filter
let tasks = JSON.parse(localStorage.getItem('tasks')) || []; // Load tasks from localStorage or start with an empty array
let currentFilter = 'all';

function saveTasks()
{
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks based on current filter
function renderTasks() {
  taskList.innerHTML = ''; // Clear existing tasks

  // Filter tasks based on the current filter
  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed; // Show only active tasks
    if (currentFilter === 'completed') return task.completed; // Show only completed tasks
    return true; // Show all tasks
  });

  // Create list items for each filtered task
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.add('task-item');
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} />
      <span>${task.text}</span>
      <button class="delete-btn">🗑️</button>
    `;

    taskList.appendChild(li);
  });
}

// Add new task
function addTask() 
{
    const text = taskInput.value.trim();
    if (text === '') return;

    tasks.push({ text: text, completed: false});
    saveTasks();
    renderTasks();
    taskInput.value = '';
}

taskInput.addEventListener('keypress', function(e) { // Listen for Enter key press
    if(e.key === 'Enter') {
        addTask();
    }
})

// Handle task item interactions (delete and toggle completed)
taskList.addEventListener('click', function(e) {
  const li = e.target.closest('.task-item');
  if (!li) return;

  const visibleItems = Array.from(taskList.children);
  const visibleIndex = visibleItems.indexOf(li);

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  const actualIndex = tasks.indexOf(filteredTasks[visibleIndex]);

  if (e.target.classList.contains('delete-btn') || e.target.closest('.delete-btn')) {
    tasks.splice(actualIndex, 1);
    saveTasks();
    renderTasks();
  }

  if (e.target.type === 'checkbox') {
    tasks[actualIndex].completed = e.target.checked;
    saveTasks();
    renderTasks();
  }
});

btnAll.addEventListener('click', function() {
  currentFilter = 'all';
  setActiveFilter(btnAll);
  renderTasks();
});

btnActive.addEventListener('click', function() {
  currentFilter = 'active';
  setActiveFilter(btnActive);
  renderTasks();
});

btnCompleted.addEventListener('click', function() {
  currentFilter = 'completed';
  setActiveFilter(btnCompleted);
  renderTasks();
});

btnClear.addEventListener('click', function() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

function setActiveFilter(activeBtn) {
  [btnAll, btnActive, btnCompleted].forEach(btn => {
    btn.classList.remove('active-filter');
  });
  activeBtn.classList.add('active-filter');
}

setActiveFilter(btnAll);
renderTasks();
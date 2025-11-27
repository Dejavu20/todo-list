// Get the add button, input field, and task list
const addButton = document.getElementById('addButton');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Function to create a new task item
function createTask(taskText) {
    const taskItem = document.createElement('li');
    taskItem.classList.add('flex', 'items-center', 'justify-between', 'bg-gray-100', 'p-2', 'rounded-lg');

    const taskContent = document.createElement('span');
    taskContent.textContent = taskText;
    taskItem.appendChild(taskContent);

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('text-red-500', 'ml-4', 'hover:text-red-700');
    deleteButton.onclick = function () {
        taskItem.remove();
    };
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);
}

// Add event listener to add button
addButton.addEventListener('click', function () {
    const taskText = taskInput.value.trim();

    if (taskText !== '') {
        createTask(taskText);
        taskInput.value = ''; // Clear input after adding the task
    }
});

// Optional: Allow Enter key to add a task
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addButton.click();
    }
});

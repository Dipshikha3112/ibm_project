// Task CRUD operations with expanded fields
function createTask(task) {
    const tasks = getTasks();
    task.id = Date.now();
    task.createdAt = new Date().toISOString();
    task.status = 'pending';
    task.progress = task.progress || 0;
    task.recurring = task.recurring || false;
    task.category = task.category || 'General';
    tasks.push(task);
    saveTasks(tasks);
    document.dispatchEvent(new Event('taskUpdated'));
}

function updateTask(updatedTask) {
    let tasks = getTasks();
    tasks = tasks.map(task => task.id === updatedTask.id ? { ...task, ...updatedTask } : task);
    saveTasks(tasks);
    document.dispatchEvent(new Event('taskUpdated'));
}

function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    document.dispatchEvent(new Event('taskUpdated'));
}

function markTaskCompleted(id) {
    let tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.status = 'completed';
        task.completedAt = new Date().toISOString();
        updateTask(task);
    }
}
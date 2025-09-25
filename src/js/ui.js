// All UI components/logic
async function initUI() {
    // Theme switching
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('defaultTheme', isDark ? 'dark' : 'light');
    });
}

// Simple template replacement function
function replaceTemplate(template, data) {
    return template.replace(/{{(\w+)}}/g, (match, key) => data[key] || '');
}

async function initTaskForm() {
    const taskFormContainer = document.getElementById('task-form');
    try {
        const response = await fetch('/src/templates/task-form.html');
        let template = await response.text();
        taskFormContainer.innerHTML = template;
    } catch (error) {
        // Fallback inline form with new fields
        taskFormContainer.innerHTML = `
            <form>
                <input type="text" name="title" placeholder="Task Title" required>
                <input type="text" name="subject" placeholder="Subject/Course">
                <textarea name="description" placeholder="Description"></textarea>
                <input type="date" name="dueDate" placeholder="Due Date (optional)">
                <input type="time" name="startTime" placeholder="Start Time (optional)">
                <input type="time" name="endTime" placeholder="End Time (optional)">
                <select name="priority">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <select name="category">
                    <option value="General">General</option>
                    <option value="Math">Math</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                </select>
                <label>Recurring: <input type="checkbox" name="recurring"></label>
                <button type="submit"><i class="fas fa-plus"></i> Add Task</button>
            </form>
        `;
    }
    const form = taskFormContainer.querySelector('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateTaskForm(form)) return;
        const task = {
            title: form.title.value,
            subject: form.subject.value,
            description: form.description.value,
            dueDate: form.dueDate.value,
            startTime: form.startTime.value,
            endTime: form.endTime.value,
            priority: form.priority.value,
            recurring: form.recurring.checked,
            category: form.category.value
        };
        createTask(task);
        form.reset();
    });
}

async function renderTaskList(searchQuery = '') {
    const taskListContainer = document.getElementById('task-list');
    taskListContainer.innerHTML = '';
    let taskTemplate;
    try {
        const response = await fetch('/src/templates/task.html');
        taskTemplate = await response.text();
    } catch (error) {
        taskTemplate = `
            <div class="task-item {{priority}} {{status}} {{overdue}}">
                <h3>{{title}} ({{subject}})</h3>
                <p>{{description}}</p>
                <p>Due: {{dueDate}} | Time: {{startTime}} - {{endTime}} | Priority: {{priority}} | Recurring: {{recurring}}</p>
                <p>Status: {{status}} | Category: {{category}}</p>
                <input type="range" class="progress-slider" min="0" max="100" value="{{progress}}">
                <button class="complete-btn"><i class="fas fa-check"></i> Complete</button>
                <button class="delete-btn"><i class="fas fa-trash"></i> Delete</button>
            </div>
        `;
    }

    const today = new Date().toISOString().split('T')[0];
    getTasks()
        .filter(task => {
            const query = searchQuery.toLowerCase();
            return !query || task.title.toLowerCase().includes(query) || (task.subject && task.subject.toLowerCase().includes(query)) || (task.description && task.description.toLowerCase().includes(query)) || (task.category && task.category.toLowerCase().includes(query));
        })
        .forEach(task => {
            const isOverdue = task.dueDate && task.dueDate < today && task.status === 'pending' ? 'overdue' : '';
            const data = { ...task, overdue: isOverdue, recurring: task.recurring ? 'Yes' : 'No' };
            const rendered = replaceTemplate(taskTemplate, data);
            const div = document.createElement('div');
            div.innerHTML = rendered;
            const taskItem = div.firstChild;
            taskItem.querySelector('.complete-btn').addEventListener('click', () => markTaskCompleted(task.id));
            taskItem.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
            const slider = taskItem.querySelector('.progress-slider');
            slider.addEventListener('input', (e) => {
                task.progress = parseInt(e.target.value);
                updateTask(task);
            });
            taskListContainer.appendChild(taskItem);
        });
}
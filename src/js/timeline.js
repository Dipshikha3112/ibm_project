// Timeline/calendar logic with filters
function getFilteredTasks(mode = 'all') {
    const tasks = getTasks().filter(task => task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (mode) {
        case 'today':
            return tasks.filter(task => new Date(task.dueDate).toDateString() === today.toDateString());
        case 'week':
            const weekEnd = new Date(today);
            weekEnd.setDate(weekEnd.getDate() + 7);
            return tasks.filter(task => {
                const due = new Date(task.dueDate);
                return due >= today && due < weekEnd;
            });
        case 'month':
            const monthEnd = new Date(today);
            monthEnd.setMonth(monthEnd.getMonth() + 1);
            return tasks.filter(task => {
                const due = new Date(task.dueDate);
                return due >= today && due < monthEnd;
            });
        default:
            return tasks;
    }
}

function getSortedTasks(mode) {
    return getFilteredTasks(mode).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}

async function renderTimeline(mode = 'all') {
    const timelineView = document.getElementById('timeline-view');
    timelineView.innerHTML = '';
    const timeline = document.createElement('div');
    timeline.classList.add('timeline');

    try {
        const response = await fetch('/src/templates/timeline.html');
        const template = await response.text();
        timeline.innerHTML = template;
    } catch (error) {
        console.error('Failed to load timeline template:', error);
    }

    const container = timeline.querySelector('.timeline-container') || timeline;

    getSortedTasks(mode).forEach((task, index) => {
        const item = document.createElement('div');
        item.classList.add('timeline-item');
        if (index % 2 === 0) item.classList.add('left');
        else item.classList.add('right');

        const content = document.createElement('div');
        content.classList.add('timeline-content');
        content.innerHTML = `
            <h3>${task.title} (${task.subject || 'General'})</h3>
            <p>${task.description || ''}</p>
            <p>Due: ${task.dueDate || 'No due date'} | Time: ${task.startTime || ''} - ${task.endTime || ''}</p>
            <p>Priority: ${task.priority} | Progress: ${task.progress}% | Recurring: ${task.recurring ? 'Yes' : 'No'}</p>
            <p>Status: ${task.status} | Category: ${task.category}</p>
        `;
        item.appendChild(content);
        container.appendChild(item);
    });

    timelineView.appendChild(timeline);
}
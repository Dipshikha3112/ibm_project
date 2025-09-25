document.addEventListener('DOMContentLoaded', async () => {
    if (getTasks().length === 0) {
        let sampleTasks = [];
        try {
            const response = await fetch('/src/data/sample-tasks.json');
            sampleTasks = await response.json();
        } catch (error) {
            console.error('Failed to load sample tasks:', error);
            sampleTasks = [
                { id: 1, title: 'Math Homework', subject: 'Math', description: 'Chapter 5 exercises', dueDate: '2025-09-30', startTime: '09:00', endTime: '11:00', priority: 'high', progress: 0, status: 'pending', createdAt: new Date().toISOString(), recurring: false, category: 'Math' },
                { id: 2, title: 'Read History Book', subject: 'History', description: 'Pages 100-150', dueDate: '2025-10-05', priority: 'medium', progress: 0, status: 'pending', createdAt: new Date().toISOString(), recurring: true, category: 'History' },
                { id: 3, title: 'Science Project', subject: 'Science', description: 'Prepare presentation', dueDate: '2025-10-10', priority: 'low', progress: 0, status: 'pending', createdAt: new Date().toISOString(), recurring: false, category: 'Science' }
            ];
        }
        saveTasks(sampleTasks);
    }

    await initUI();
    initTaskForm();
    renderTaskList();
    renderTimeline();
    renderAnalytics();
    initReminders();
    initPomodoro();
    initQuotes();
    initDailyTip();
    initSettings();
    updateStreak();
    initNotes();
    initGoals();
    initWeather();
    initResources();

    document.addEventListener('taskUpdated', () => {
        renderTaskList();
        renderTimeline();
        renderAnalytics();
        updateStreak();
    });

    document.getElementById('task-search').addEventListener('input', (e) => {
        renderTaskList(e.target.value);
    });

    document.getElementById('timeline-view-mode').addEventListener('change', (e) => {
        renderTimeline(e.target.value);
    });

    document.getElementById('export-tasks').addEventListener('click', exportTasks);

    document.getElementById('import-tasks').addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const importedTasks = JSON.parse(event.target.result);
                    saveTasks([...getTasks(), ...importedTasks]);
                    document.dispatchEvent(new Event('taskUpdated'));
                } catch (err) {
                    alert('Invalid JSON file');
                }
            };
            reader.readAsText(file);
        };
        input.click();
    });

    document.getElementById('settings-toggle').addEventListener('click', () => {
        const settings = document.getElementById('settings-section');
        settings.style.display = settings.style.display === 'none' ? 'block' : 'none';
    });
});

function exportTasks() {
    const tasks = getTasks();
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks.json';
    a.click();
    URL.revokeObjectURL(url);
}

function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    const lastCompletion = localStorage.getItem('lastCompletionDate');
    let streak = parseInt(localStorage.getItem('studyStreak')) || 0;

    const completedToday = getTasks().some(t => t.completedAt && t.completedAt.split('T')[0] === today);
    if (completedToday) {
        if (lastCompletion === today) {
        } else if (lastCompletion && new Date(today).getDate() - new Date(lastCompletion).getDate() === 1) {
            streak++;
        } else {
            streak = 1;
        }
        localStorage.setItem('studyStreak', streak);
        localStorage.setItem('lastCompletionDate', today);
    } else if (lastCompletion && new Date(today).getTime() - new Date(lastCompletion).getTime() > 86400000) {
        streak = 0;
        localStorage.setItem('studyStreak', streak);
    }

    document.getElementById('streak-display').textContent = `Current Streak: ${streak} days`;
    document.getElementById('streak-reminder').textContent = streak > 0 ? `Hoot hoot! You've kept your streak for ${streak} days!` : `Hoot hoot! Don't break your streak today! (Last checked: 11:51 AM IST, Sep 25, 2025)`;
}
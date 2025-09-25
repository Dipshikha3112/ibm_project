// Notifications and alarms with custom interval and sound
let reminderInterval = 3600000; // Default 1 hour in ms

function initReminders() {
    if (!("Notification" in window)) {
        console.log("Browser does not support notifications");
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            setReminders();
        }
    });

    // Load from settings
    reminderInterval = parseInt(localStorage.getItem('reminderInterval')) || 3600000;
}

function setReminders() {
    const tasks = getTasks().filter(task => task.status === 'pending' && task.dueDate);
    tasks.forEach(task => {
        const dueTime = new Date(task.dueDate + 'T' + (task.startTime || '00:00')).getTime() - Date.now();
        if (dueTime > 0) {
            setTimeout(() => {
                new Notification('Study Planner Reminder', {
                    body: `Task "${task.title}" is due soon!`,
                    icon: 'https://img.icons8.com/color/48/000000/alarm.png'
                });
                new Audio('https://www.soundjay.com/buttons/beep-07.mp3').play(); // Free beep sound
            }, dueTime - reminderInterval);
        }
    });
}

// Re-set on task update
document.addEventListener('taskUpdated', setReminders);
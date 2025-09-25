// Stats and productivity insights with streak
function calculateAnalytics() {
    const tasks = getTasks();
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = total - completed;
    const productivity = total > 0 ? (completed / total * 100).toFixed(2) : 0;

    const completedTasks = tasks.filter(t => t.completedAt);
    const avgTime = completedTasks.reduce((acc, t) => acc + (new Date(t.completedAt) - new Date(t.createdAt)) / (1000 * 60 * 60 * 24), 0) / completedTasks.length || 0;

    const studyHours = completed * 2; // Placeholder

    const today = new Date().toISOString().split('T')[0];
    const overdue = tasks.filter(t => t.dueDate && t.dueDate < today && t.status === 'pending').length;

    const punctual = completedTasks.filter(t => new Date(t.completedAt) <= new Date(t.dueDate)).length;
    const punctuality = completed > 0 ? (punctual / completed * 100).toFixed(2) : 0;

    const recurring = tasks.filter(t => t.recurring).length;

    const avgProgress = tasks.reduce((acc, t) => acc + (t.progress || 0), 0) / total || 0;

    const streak = parseInt(localStorage.getItem('studyStreak')) || 0;

    return { total, completed, pending, productivity, avgCompletionDays: avgTime.toFixed(2), studyHours, punctuality, overdue, recurring, avgProgress: avgProgress.toFixed(2), streak };
}

async function renderAnalytics() {
    const analyticsPanel = document.getElementById('analytics-panel');
    let template;
    try {
        const response = await fetch('/src/templates/analytics.html');
        template = await response.text();
    } catch (error) {
        template = `
            <p>Total Tasks: {{total}}</p>
            <p>Completed: {{completed}}</p>
            <p>Pending: {{pending}}</p>
            <p>Overdue: {{overdue}}</p>
            <p>Recurring: {{recurring}}</p>
            <p>Productivity: {{productivity}}%</p>
            <p>Avg Completion Time: {{avgCompletionDays}} days</p>
            <p>Avg Progress: {{avgProgress}}%</p>
            <p>Estimated Study Hours: {{studyHours}}</p>
            <p>Punctuality: {{punctuality}}%</p>
            <p>Study Streak: {{streak}} days</p>
            <canvas id="analytics-chart" width="400" height="200"></canvas>
        `;
    }

    const stats = calculateAnalytics();
    analyticsPanel.innerHTML = replaceTemplate(template, stats);

    // Canvas bar chart
    const ctx = document.getElementById('analytics-chart').getContext('2d');
    ctx.clearRect(0, 0, 400, 200);
    const labels = ['Completed', 'Pending', 'Overdue', 'Recurring', 'Streak'];
    const data = [stats.completed, stats.pending, stats.overdue, stats.recurring, stats.streak];
    const colors = ['#4CAF50', '#FF9800', '#F44336', '#2196F3', '#FF5722'];
    data.forEach((value, index) => {
        const barWidth = 70;
        const barHeight = (value / Math.max(...data, 1)) * 150;
        ctx.fillStyle = colors[index];
        ctx.fillRect(index * 80 + 20, 200 - barHeight, barWidth, barHeight);
        ctx.fillStyle = '#333';
        ctx.fillText(labels[index], index * 80 + 20, 210);
        ctx.fillText(value, index * 80 + 35, 190 - barHeight);
    });
}
// Settings for reminder interval, theme preference, etc.
function initSettings() {
    const settingsForm = document.getElementById('settings-form');
    settingsForm.innerHTML = `
        <form>
            <label>Reminder Before Due (minutes): 
                <input type="number" name="reminderMin" value="${reminderInterval / 60000}" min="5">
            </label>
            <label>Default Theme: 
                <select name="theme">
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                </select>
            </label>
            <button type="submit">Save Settings</button>
        </form>
    `;
    const form = settingsForm.querySelector('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        reminderInterval = parseInt(form.reminderMin.value) * 60000;
        localStorage.setItem('reminderInterval', reminderInterval);
        const theme = form.theme.value;
        localStorage.setItem('defaultTheme', theme);
        document.body.classList.toggle('dark-mode', theme === 'dark');
        setReminders(); // Re-set with new interval
        alert('Settings saved!');
    });

    // Load default theme
    const savedTheme = localStorage.getItem('defaultTheme');
    if (savedTheme) {
        document.body.classList.toggle('dark-mode', savedTheme === 'dark');
        document.getElementById('theme-toggle').innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}
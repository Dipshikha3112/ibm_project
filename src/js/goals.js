function initGoals() {
    const goalsList = document.getElementById('goals-list');
    const goalInput = document.getElementById('goal-input');
    const addBtn = document.getElementById('add-goal');

    const savedGoals = JSON.parse(localStorage.getItem('dailyGoals')) || [];
    renderGoals(savedGoals, goalsList);

    addBtn.addEventListener('click', () => {
        if (goalInput.value.trim()) {
            savedGoals.push({ text: goalInput.value, completed: false });
            localStorage.setItem('dailyGoals', JSON.stringify(savedGoals));
            renderGoals(savedGoals, goalsList);
            goalInput.value = '';
        }
    });
}

function renderGoals(goals, list) {
    list.innerHTML = '';
    goals.forEach((goal, index) => {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = goal.completed;
        checkbox.addEventListener('change', () => {
            goals[index].completed = checkbox.checked;
            localStorage.setItem('dailyGoals', JSON.stringify(goals));
        });
        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(goal.text));
        list.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', initGoals);
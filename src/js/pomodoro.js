// Pomodoro timer logic
let pomodoroTime = 25 * 60; // 25 min
let breakTime = 5 * 60; // 5 min
let currentTime = pomodoroTime;
let isRunning = false;
let isWork = true;
let timerInterval;

function initPomodoro() {
    const startBtn = document.getElementById('pomodoro-start');
    const stopBtn = document.getElementById('pomodoro-stop');
    const resetBtn = document.getElementById('pomodoro-reset');
    const timerDisplay = document.getElementById('pomodoro-timer');
    const statusDisplay = document.getElementById('pomodoro-status');

    startBtn.addEventListener('click', () => {
        if (!isRunning) {
            isRunning = true;
            timerInterval = setInterval(updateTimer, 1000);
        }
    });

    stopBtn.addEventListener('click', () => {
        isRunning = false;
        clearInterval(timerInterval);
    });

    resetBtn.addEventListener('click', () => {
        isRunning = false;
        clearInterval(timerInterval);
        currentTime = pomodoroTime;
        isWork = true;
        updateDisplay(timerDisplay, statusDisplay);
    });

    updateDisplay(timerDisplay, statusDisplay);
}

function updateTimer() {
    if (currentTime > 0) {
        currentTime--;
    } else {
        isWork = !isWork;
        currentTime = isWork ? pomodoroTime : breakTime;
        new Audio('https://www.soundjay.com/buttons/beep-07.mp3').play();
    }
    updateDisplay(document.getElementById('pomodoro-timer'), document.getElementById('pomodoro-status'));
}

function updateDisplay(timerDisplay, statusDisplay) {
    const minutes = Math.floor(currentTime / 60);
    const seconds = currentTime % 60;
    timerDisplay.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    statusDisplay.textContent = isWork ? 'Work Session' : 'Break Time';
}
const tips = [
    "Stay hydrated while studying to keep your brain sharp.",
    "Take short breaks every 25 minutes using the Pomodoro technique.",
    "Review notes daily to reinforce memory.",
    "Set specific, achievable goals for each study session.",
    "Use active recall to test yourself on material.",
    "Organize your study space to minimize distractions.",
    "Get enough sleep – it's essential for learning.",
    "Eat healthy snacks like nuts and fruits for energy.",
    "Practice past exams to build confidence.",
    "Teach the material to someone else to master it.",
    "Break complex topics into smaller, manageable parts.",
    "Use flashcards for quick revision of key concepts.",
    "Schedule your study time to avoid last-minute cramming.",
    "Listen to instrumental music to enhance focus.",
    "Take notes by hand to improve retention.",
    "Set a timer to stay on track with your tasks.",
    "Reward yourself after completing a study goal.",
    "Join a study group to share and learn from others.",
    "Use online resources like Khan Academy for extra help.",
    "Practice mindfulness to reduce stress before exams.",
    "Keep a positive attitude to boost motivation.",
    "Create a study checklist to track progress.",
    "Avoid multitasking to maintain concentration.",
    "Use mnemonic devices to memorize difficult information.",
    "Read aloud to engage different parts of your brain.",
    "Summarize chapters in your own words.",
    "Take a walk to clear your mind during breaks.",
    "Use a planner to organize your study schedule.",
    "Ask questions when you don’t understand something.",
    "Review mistakes to learn from them.",
    "Set up a distraction-free zone for studying.",
    "Practice deep breathing to stay calm under pressure.",
    "Use apps like Quizlet for interactive learning.",
    "Prioritize topics based on exam weightage.",
    "Keep a notebook for quick ideas and insights.",
    "Study with a friend to stay accountable.",
    "Use colored pens to highlight important points.",
    "Take mock tests to simulate exam conditions.",
    "Keep a water bottle handy to stay hydrated.",
    "Limit social media during study hours.",
    "Review the day’s lessons before bed.",
    "Use diagrams to visualize complex concepts.",
    "Set short-term goals to stay motivated.",
    "Take regular eye breaks from screens.",
    "Practice time management with a timer.",
    "Use online forums to clarify doubts.",
    "Keep your study materials organized.",
    "Reward yourself with a treat after studying.",
    "Reflect on your progress weekly.",
    "Stay consistent with a daily study routine.",
    "Use mind maps to connect ideas visually.",
    "Practice problem-solving daily to sharpen skills.",
    "Record lectures to review later if needed.",
    "Set a goal to learn one new thing each day.",
    "Use a whiteboard for brainstorming ideas.",
    "Take notes in bullet points for clarity.",
    "Avoid studying in bed to stay focused.",
    "Use a calendar to track long-term goals.",
    "Practice active listening during lessons.",
    "Break study sessions into 50-minute blocks.",
    "Use sticky notes for quick reminders.",
    "Test yourself with practice quizzes.",
    "Stay curious to fuel your learning journey.",
    "Keep a journal of your study progress.",
    "Use podcasts to learn on the go.",
    "Collaborate with peers on group projects.",
    "Review your notes within 24 hours.",
    "Use a timer to avoid overstudying.",
    "Create a reward system for milestones.",
    "Practice explaining concepts simply.",
    "Use online tutorials for tricky topics.",
    "Keep a positive mindset during challenges.",
    "Take a 5-minute stretch break hourly.",
    "Use apps to block distracting websites.",
    "Review old tests to identify weak areas.",
    "Set a specific study location at home.",
    "Use highlighters sparingly for key points.",
    "Practice deep focus with the Pomodoro method.",
    "Keep a log of completed tasks.",
    "Use videos to supplement textbook learning.",
    "Stay organized with a daily to-do list.",
    "Take time to celebrate small victories.",
    "Use repetition to memorize facts.",
    "Seek feedback to improve your study habits."
];

let currentTipIndex = 0;
const tipInterval = 5000; // 5 seconds

function initDailyTip() {
    displayTip();
    setInterval(() => {
        currentTipIndex = (currentTipIndex + 1) % tips.length;
        displayTip();
    }, tipInterval);
}

function displayTip() {
    const tipDisplay = document.getElementById('tip-display');
    tipDisplay.innerHTML = `<p>${tips[currentTipIndex]}</p>`;
}

document.addEventListener('DOMContentLoaded', initDailyTip);
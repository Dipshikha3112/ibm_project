# Smart Study Planner  

Welcome to the **Smart Study Planner**, a web-based application designed to help students organize their study schedules, track tasks, set goals, and stay motivated with motivational quotes, daily tips, and a Pomodoro timer.  

Built with **HTML, CSS, and JavaScript**, this tool offers a user-friendly interface with features like task management, timeline visualization, analytics, weather updates, and more.  

_Last Updated: 01:27 PM IST, Thursday, September 25, 2025_  

---

## 🚀 Features  

- **Task Management**: Add, edit, delete, and search tasks with priorities and due dates.  
- **Timeline**: Visualize your study schedule with customizable views (all, today, week, month).  
- **Analytics**: Track your study progress and productivity.  
- **Pomodoro Timer**: Use the Pomodoro technique for focused study sessions.  
- **Motivational Quotes**: Rotate through inspiring quotes every 5 seconds.  
- **Daily Tips**: Get refreshed study tips in a carousel every 5 seconds.  
- **Notes**: Take and save notes directly in the app.  
- **Daily Goals**: Set and track short-term goals.  
- **Weather**: Display local weather (via OpenWeatherMap API).  
- **Study Streaks**: Maintain streaks with an encouraging owl reminder.  
- **Learning Resources**: Add and manage useful links or resources.  
- **Settings**: Toggle dark mode and customize the app.  
- **Responsive Design**: Works on desktops, tablets, and mobiles.  

---

## 📋 Prerequisites  

- A modern web browser (Chrome, Firefox, Edge, etc.).  
- Node.js (optional, for development tools).  
- A local web server (e.g., VS Code Live Server or Python’s `http.server`).  
- An **OpenWeatherMap API key** for weather functionality.  

---

## ⚙️ Setup Instructions  

### 1. Clone the Repository  
```bash
git clone https://github.com/your-username/smart-study-planner.git
cd smart-study-planner
```

### 2. Install Dependencies  
This project uses plain **HTML, CSS, and JavaScript**, so no complex dependencies are required.  
If you plan to enhance it:  
- Ensure **Node.js** is installed.  
- Run `npm install` if additional packages are added later.  

### 3. Configure the Weather API  
1. Sign up for a free account at [OpenWeatherMap](https://openweathermap.org/).  
2. Generate an API key from your dashboard.  
3. Open `src/js/weather.js` and replace:  
   ```javascript
   const API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
   ```  
   with your actual API key.  

📌 Note: The app requests location permission. If denied, it defaults to **London**.  

### 4. Add Custom Images  
- Place decorative images (e.g., `Decorative left.jpg`, `Decorative right.jpg`, `DailyTipImage.jpg`) inside:  
  ```
  public/assets/images/
  ```  
- Ensure file names match those in `index.html` (case-sensitive).  

### 5. Run the Application  

#### Option 1: VS Code Live Server  
- Install the **Live Server** extension.  
- Right-click `public/index.html` → **Open with Live Server**.  

#### Option 2: Python Server  
```bash
cd public
python -m http.server 8000
```
- Open: [http://localhost:8000](http://localhost:8000)  

✅ Allow location access when prompted for weather data.  

---

## 🎯 Usage  

- **Tasks**: Add via form, search, export/import as JSON.  
- **Timeline**: Switch between daily, weekly, monthly, or all tasks.  
- **Pomodoro**: Start, stop, or reset 25-minute focus sessions.  
- **Quotes & Tips**: Auto-refresh every 5 seconds.  
- **Notes & Goals**: Save notes and track daily goals.  
- **Weather**: View local weather (requires API).  
- **Streaks**: Complete tasks to build streaks.  
- **Resources**: Add learning links for quick access.  
- **Settings**: Toggle **dark mode** or adjust preferences.  

---

## 📂 Project Structure  

```text
smart-study-planner/
├── public/              # Static files
│   ├── assets/          # Images and assets
│   │   └── images/      # Decorative images
│   └── index.html       # Main HTML file
│
├── src/                 # Source code
│   ├── css/             # Styles
│   │   ├── styles.css
│   │   └── timeline.css
│   ├── js/              # JavaScript logic
│   │   ├── storage.js
│   │   ├── tasks.js
│   │   ├── timeline.js
│   │   ├── reminders.js
│   │   ├── analytics.js
│   │   ├── pomodoro.js
│   │   ├── quotes.js
│   │   ├── daily_tip.js
│   │   ├── settings.js
│   │   ├── notes.js
│   │   ├── goals.js
│   │   ├── weather.js
│   │   ├── resources.js
│   │   ├── ui.js
│   │   └── app.js
│   ├── components/      # Reusable components
│   │   ├── TaskForm.js
│   │   ├── TaskList.js
│   │   ├── TimelineView.js
│   │   └── AnalyticsPanel.js
│   ├── data/            # Sample data
│   │   └── sample-tasks.json
│   ├── templates/       # HTML templates
│   └── package.json     # (Optional) Node.js config
│
├── README.md            # Project documentation
└── .gitignore           # Git ignore file
```

---

## 🤝 Contributing  

1. Fork the repository.  
2. Create a new branch:  
   ```bash
   git checkout -b feature-branch
   ```
3. Commit your changes:  
   ```bash
   git commit -m "Add feature"
   ```
4. Push to your branch:  
   ```bash
   git push origin feature-branch
   ```
5. Open a **Pull Request** with details.  

---

## 📜 License  

This project is open-source under the **MIT License**.  

# 🏆 Sports World (Assignment 02 - Task 1)

A React-based rebuild of the Sports World static site, featuring dynamic data, API integrations, and AI interactivity. This project fulfills the requirements for **Task 1** (React Migration).

## 📸 Project Screenshots

### 1. Home Page (with AI Chat & Weather)
*Features the Hero section, "Ask AI" widget, and live Weather integration.*
![Home Page](A02/public/assets/home-screenshot.png)

### 2. Player Gallery (Dynamic JSON Data)
*Player cards generated dynamically from local data files with hover effects.*
![Players Page](A02/public/assets/players-screenshot.png)

### 3. Contact Form (Firebase Integration)
*Functional form that persists user submissions to Firestore.*
![Contact Page](A02/public/assets/contact-screenshot.png)

---

## 🚀 Project Description

[cite_start]This project demonstrates the transition from static HTML to a modular **React.js** architecture[cite: 7, 9]. [cite_start]It utilizes **Hooks** (`useState`, `useEffect`) for state management [cite: 11][cite_start], **CSS Modules** for scoped styling (replacing inline CSS)[cite: 26], and a dual-frontend/backend architecture to securely handle API requests.

### Key Features
* [cite_start]**Dynamic Content:** Player and Fixture data loaded from local JSON files to simulate a database[cite: 13].
* [cite_start]**🤖 Ask AI:** Integrated Google Gemini API for an interactive sports chatbot on the home screen[cite: 28].
* [cite_start]**☁️ Live Weather:** Fetches real-time weather data for cities via OpenWeatherMap[cite: 12].
* [cite_start]**🔥 Firebase Firestore:** Persists contact form submissions to the cloud[cite: 16].
* [cite_start]**💾 Local Storage:** Remembers user's "Favorites" list and Theme preferences (Dark/Light mode)[cite: 15].
* [cite_start]**🎥 Media:** Embedded video content for match highlights[cite: 17].

---

## 📡 APIs & Endpoints Used

| API | Endpoint / Usage |
| :--- | :--- |
| **OpenWeatherMap** | [cite_start]`https://api.openweathermap.org/data/2.5/weather?q={city}` [cite: 12] |
| **Google Gemini** | [cite_start]`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent` [cite: 28] |

---

## 🛠️ Tech Stack

* **Framework:** React.js (Create React App)
* [cite_start]**Styling:** CSS Modules (Responsive & Scoped) [cite: 26]
* [cite_start]**Routing:** React Router DOM [cite: 30]
* **Backend Proxy:** Node.js / Express (Handles API Key security)
* [cite_start]**Database:** Firebase Firestore [cite: 16]

---

## ⚙️ Setup & Run Instructions

This project requires a **Node.js Proxy Server** (to hide API keys) and the **React Frontend** to run simultaneously.

### 1. Clone & Install
```bash
git clone <your-repo-link>
cd sports-world
```

### 2. Backend Setup (Proxy)
The proxy handles Gemini and Weather requests to prevent CORS errors.

```bash
cd gemini-proxy
npm install
# Create a .env file in this folder with:
# PORT=8080
# GEMINI_API_KEY=...
# OPENWEATHER_API_KEY=...
node server.js
```

Output: Gemini proxy running on port 8080

### 3. Frontend Setup (React)
Open a new terminal in the root folder.

```bash
npm install
npm start
```

## The application will launch at http://localhost:3000.

### 👥 Contribution Log
Member Name  Task Focus  Contributions
Tahir Minhas  Task 1 Lead  Main development of Task 1 (React Website). Implemented Components, Routing, State Management, and styling.
Saad Ahmed  Task 2 Lead  Developed Task 2 (GitHub User Search) and handled repository management/merging.
Usman Khan  Task 1 Support  Provided minor assistance and debugging support for Task 1.

### 📂 Folder Structure
src/
├── assets/         # Images and Video files
├── components/     # Reusable UI (Header, PlayerCard, AskAI)
├── data/           # Local JSON data (players.js, fixtures.js)
├── pages/          # Route Views (Home, Players, Contact)
├── services/       # API logic (firebase.js, cricketApi.js)
└── styles/         # CSS Modules


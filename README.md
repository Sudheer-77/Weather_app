# 🌦️ Weather App – Real-Time Weather Dashboard

A modern and responsive Weather Dashboard built using **Node.js, Express.js, EJS, and OpenWeatherMap API**. This application allows users to search for any city and view current weather conditions, weather highlights, and upcoming forecasts through a clean, interactive dashboard.

## 🚀 Features

- 🔍 **City Search** – Search weather information for different cities.
- 🌡️ **Current Weather** – View current temperature and weather conditions.
- 💨 **Wind Speed** – Display current wind speed.
- 💧 **Humidity** – View humidity levels.
- 🌤️ **Weather Highlights** – View pressure, visibility, cloud cover, and temperature range.
- 📈 **Temperature Chart** – Visualize upcoming temperature changes.
- 🕒 **Weather Forecast** – View upcoming weather forecasts at 3-hour intervals.
- 🎨 **Modern Dashboard UI** – Clean, dark-themed and responsive interface.
- 🔐 **Secure API Configuration** – Store API keys using environment variables.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| EJS | Dynamic HTML rendering |
| Axios | HTTP requests to weather API |
| OpenWeatherMap API | Weather information |
| HTML5 | Page structure |
| CSS3 | Dashboard styling |
| JavaScript | Application logic |
| Chart.js | Temperature visualization |
| dotenv | Environment variable management |

## 📂 Project Structure

```text
Weather_app/
│
├── public/
│   └── images/
│
├── views/
│   └── index.ejs
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sudheer-77/Weather_app.git
```

### 2. Navigate to the Project Folder

```bash
cd Weather_app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure OpenWeatherMap API

Get your API key from:

https://openweathermap.org/api

Create a `.env` file in the project root directory.

Add your API key:

```env
API_KEY=your_openweathermap_api_key
```

**Important:** Never upload your `.env` file or expose your API key on GitHub.

### 5. Start the Application

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:3000
```

## 🌐 API Integration

This application uses OpenWeatherMap API endpoints:

**Current Weather:**
```text
https://api.openweathermap.org/data/2.5/weather
```

**5-Day Forecast:**
```text
https://api.openweathermap.org/data/2.5/forecast
```

The forecast API provides weather information at 3-hour intervals for up to 5 days.

## 🎯 Project Objective

The objective of this project is to develop a real-time weather application while gaining practical experience in:

- Node.js and Express.js backend development.
- REST API integration using Axios.
- Dynamic web page rendering using EJS.
- Environment variable configuration.
- Handling API responses and errors.
- Building responsive and interactive dashboards.

## 👨‍💻 Developer
Application link:https://weather-app-vmfg.onrender.com/

**Sudheer Kumar Dash**

- GitHub: [Sudheer-77](https://github.com/Sudheer-77)
- Project Repository: [Weather_app](https://github.com/Sudheer-77/Weather_app)

---

⭐ If you find this project useful, consider giving it a star!

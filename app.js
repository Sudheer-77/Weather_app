const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const app = express();
const PORT = 3000;

// Use your actual API key from OpenWeatherMap here
const API_KEY = "2b1cf884a424049a9bb439af713b82ff";

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
    res.render("index", { weather: null, error: null });
});

app.post("/", async (req, res) => {
    const city = req.body.city;

    if (!city) {
        return res.render("index", { weather: null, error: "Please enter a city name" });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

    try {
        const response = await axios.get(url);
        res.render("index", { weather: response.data, error: null });
    } catch (err) {
        res.render("index", { weather: null, error: "City not found or API error" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

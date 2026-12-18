
require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const PORT = 3000;

const API_KEY = process.env.API_KEY;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
    res.render("index", {
        weather: null,
        forecast: null,
        error: null
    });
});

// Search weather
app.post("/", async (req, res) => {

    const city = req.body.city;

    if (!city) {
        return res.render("index", {
            weather: null,
            forecast: null,
            error: "Please enter a city name"
        });
    }

    try {

        // Current weather API
        const currentUrl =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`;

        const currentResponse = await axios.get(currentUrl);

        const weather = currentResponse.data;

        // 5-day forecast API
        const forecastUrl =
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}`;

        let forecast = null;

        try {
            const forecastResponse = await axios.get(forecastUrl);
            forecast = forecastResponse.data;
        } catch (forecastError) {
            console.log("Forecast API error:", forecastError.message);
        }

        res.render("index", {
            weather,
            forecast,
            error: null
        });

    } catch (err) {

        console.log("Weather API error:", err.message);

        res.render("index", {
            weather: null,
            forecast: null,
            error: "City not found or API error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

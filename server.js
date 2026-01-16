const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let dailyData = [];

// Test route
app.get("/", (req, res) => {
    res.send("Backend is running");
});

// POST: save data
app.post("/api/save", (req, res) => {
    console.log("POST /api/save called");
    console.log(req.body);

    const { date, mood, water, journal } = req.body;

    if (!date || !mood) {
        return res.status(400).json({ message: "Missing data" });
    }

    dailyData.push({ date, mood, water, journal });



    res.json({ message: "Data saved successfully!" });
});

// GET: retrieve data
app.get("/api/data", (req, res) => {
    res.json(dailyData);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on https://richa3121.github.io/mental_welness_frontend/:${PORT}`);
});
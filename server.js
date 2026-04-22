const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(express.json());
app.use(cors());

// Add user
app.post("/users", (req, res) => {
    const name = req.body.name;

    db.query("INSERT INTO users(name) VALUES(?)", [name], (err) => {
        if (err) throw err;
        res.send("Inserted");
    });
});

// Get users
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.listen(5000, () => {
    console.log("Backend running on 5000");
});
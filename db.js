const mysql = require("mysql");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "21142114",
    database: "appdb"
});

db.connect();

module.exports = db;
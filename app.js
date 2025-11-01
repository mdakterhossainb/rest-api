//
// const bodyParser = require("body-parser");
const usersRouter = require("./routes/user.route");
// // const users = require("./models/users.model");

// app.use(bodyParser.urlencoded({extended: true}));
// app.use(bodyParser.json());

const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use("/api/users", usersRouter);

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

// route error
app.use((req, res, next) => {
    res.status(404).json({
        message: "not a valid number",
    });
});

// server error
app.use((err, req, res, next) => {
    res.status(500).json({
        message: "something broke",
    });
});
module.exports = app;

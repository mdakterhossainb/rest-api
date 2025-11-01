const express = require("express");
const morgan = require("morgan");
const app = express();
const port = 4000;
app.use(morgan("dev"));
app.get("/register", (req, res) => {
    res.send("show url from console");
});

app.get("/", (req, res) => {
    res.status(200).send("testing api");
});
app.listen(port, () => {
    console.log(`server is running on port http://localhost:${port}`);
});

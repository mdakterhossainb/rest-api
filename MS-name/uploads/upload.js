const express = require("express");
const multer = require("multer");
const app = express();
const port = 4000;
//file upload start
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        const name = Date.now() + "-" + file.originalname;
        cb(null, name);
    },
});

const upload = multer({storage: storage});
//file upload end

app.get("/register", (req, res) => {
    res.status(200).sendFile(__dirname + "/views/index.html");
});
app.post("/register", upload.single("image"), (req, res) => {
    res.status(200).send("file is uploaded");
});
app.get("/", (req, res) => {
    res.status(200).send("testing api");
});
app.listen(port, () => {
    console.log(`server is running on port http://localhost:${port}`);
});

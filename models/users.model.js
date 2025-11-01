const {v4: uuidv4} = require("uuid");
const users = [
    {
        id: uuidv4(),
        username: "anisul islam",
        email: "mdakterhossain997@gmail.com",
    },
    {
        id: uuidv4(),
        username: "anisul",
        email: "anisul@gmail.com",
    },
];
module.exports = users;

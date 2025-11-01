const {getAllUsers, createUser, updateUser, deleteUser} = require("../controllers/user.controller");
const router = require("express").Router();
router.get("/", (req, res) => {
    res.send("bismillah");
});
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
module.exports = router;

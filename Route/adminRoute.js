const express = require("express");
const adminLogin = require("../Controller/adminController");
const authMiddleware = require("../Middleware/authMiddleware");

const router = express.Router();

router.post("/login", adminLogin);

router.get("/dashboard", authMiddleware, (req, res) => {
    res.josn({ message: "Welcome Admin Dashboard" })
})

module.exports = router
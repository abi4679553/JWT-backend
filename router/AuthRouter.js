const express = require("express");

const { Register ,Login ,Dashboard} = require("../controller/AuthController");
const AuthMiddleware = require("../middleware/AuthMiddleware");

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.get("/Dashboard",AuthMiddleware,Dashboard)

module.exports = router;
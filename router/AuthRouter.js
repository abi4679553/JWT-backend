const express = require("express");

const { Register ,Login ,Dashboard,Refresh} = require("../controller/AuthController");
const AuthMiddleware = require("../middleware/AuthMiddleware");

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.post("/refresh", Refresh);
router.get("/Dashboard",AuthMiddleware,Dashboard)

module.exports = router;
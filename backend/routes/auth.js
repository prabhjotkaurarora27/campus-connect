const express = require("express");
const router = express.Router();
const { register, login, getMe, getAmbassadors } = require("../controllers/authController");
const { authMiddleware, adminOnly } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.get("/ambassadors", authMiddleware, adminOnly, getAmbassadors);

module.exports = router;

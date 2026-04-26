const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");

// GET /api/leaderboard — top ambassadors by points
router.get("/", authMiddleware, async (req, res) => {
  try {
    const ambassadors = await User.find({ role: "ambassador" })
      .select("-password")
      .sort({ points: -1 })
      .limit(20);

    const leaderboard = ambassadors.map((u, idx) => ({
      rank: idx + 1,
      id: u._id,
      name: u.name,
      email: u.email,
      points: u.points,
      badges: u.badges,
      streak: u.streak,
      avatar: u.avatar || "",
    }));

    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;

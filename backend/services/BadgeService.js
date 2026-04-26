const User = require("../models/User");
const Task = require("../models/Task");

const BADGE_RULES = [
  { key: "first_task", label: "🎯 First Task", condition: (tasks) => tasks >= 1 },
  { key: "five_tasks", label: "⚡ Task Warrior", condition: (tasks) => tasks >= 5 },
  { key: "ten_tasks", label: "🏆 Top Performer", condition: (tasks) => tasks >= 10 },
  { key: "streak_3", label: "🔥 On Fire", condition: (_, streak) => streak >= 3 },
  { key: "points_100", label: "💎 Century Club", condition: (_, __, points) => points >= 100 },
  { key: "points_500", label: "👑 Elite Ambassador", condition: (_, __, points) => points >= 500 },
];

const awardBadges = async (user) => {
  const approvedTasks = await Task.countDocuments({ assignedTo: user._id, status: "approved" });
  const newBadges = [];

  for (const rule of BADGE_RULES) {
    if (!user.badges.includes(rule.key) && rule.condition(approvedTasks, user.streak, user.points)) {
      user.badges.push(rule.key);
      newBadges.push(rule.label);
    }
  }

  if (newBadges.length > 0) await user.save();
  return newBadges;
};

module.exports = { awardBadges };

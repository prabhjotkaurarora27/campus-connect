const express = require("express");
const router = express.Router();
const { getTasks, createTask, submitTask, approveTask, rejectTask, getTaskStats, generateDemoTasks, submitSampleTask } = require("../controllers/taskController");
const { authMiddleware, adminOnly } = require("../middleware/auth");

router.use(authMiddleware);

router.get("/stats", getTaskStats);
router.get("/", getTasks);
router.post("/", adminOnly, createTask);
router.post("/demo/generate", adminOnly, generateDemoTasks);
router.post("/demo/submit-sample", adminOnly, submitSampleTask);
router.post("/:id/submit", submitTask);
router.post("/:id/approve", adminOnly, approveTask);
router.post("/:id/reject", adminOnly, rejectTask);

module.exports = router;

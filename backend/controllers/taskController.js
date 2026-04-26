const Task = require("../models/Task");
const User = require("../models/User");
const { evaluateTask } = require("../services/AIService");
const { awardBadges } = require("../services/BadgeService");

// GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { assignedTo: req.user.id };
    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email avatar")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/tasks  (admin only)
const createTask = async (req, res) => {
  try {
    const { title, description, category, points, deadline, assignedTo } = req.body;
    if (!title || !description || !points) {
      return res.status(400).json({ message: "Title, description, and points are required" });
    }
    const task = await Task.create({
      title, description, category, points, deadline,
      assignedTo: assignedTo || null,
      createdBy: req.user.id,
    });
    await task.populate("assignedTo", "name email");
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/tasks/:id/submit  (ambassador)
const submitTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.assignedTo && task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ message: "This task is not assigned to you" });
    }

    if (task.status === "approved") {
      return res.status(400).json({ message: "Task already approved" });
    }

    const { proofUrl, proofDescription } = req.body;
    task.proof = { url: proofUrl || "", description: proofDescription || "", submittedAt: new Date() };
    task.status = "submitted";
    task.assignedTo = task.assignedTo || req.user.id;
    await task.save();

    res.json({ message: "Task submitted successfully", task });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/tasks/:id/approve  (admin only)
const approveTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("assignedTo");
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.status !== "submitted") {
      return res.status(400).json({ message: "Task must be in 'submitted' state to approve" });
    }

    // Run AI evaluation
    const aiResult = await evaluateTask({
      proofDescription: task.proof?.description || "",
      proofUrl: task.proof?.url || "",
      taskDescription: task.description,
      taskCategory: task.category,
    });

    task.status = "approved";
    task.aiScore = aiResult.score;
    task.aiFeedback = aiResult.feedback;
    task.aiBreakdown = aiResult.breakdown;
    await task.save();

    // Award points to ambassador
    const ambassador = task.assignedTo;
    if (ambassador) {
      // Scale points awarded by AI score (80% base + up to 20% AI bonus)
      const pointsEarned = Math.round(task.points * (0.8 + (aiResult.score / 100) * 0.2));
      ambassador.points += pointsEarned;
      await ambassador.save();
      const newBadges = await awardBadges(ambassador);

      return res.json({
        message: "Task approved and AI evaluation complete",
        task,
        aiResult,
        pointsAwarded: pointsEarned,
        newBadges,
      });
    }

    res.json({ message: "Task approved", task, aiResult });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/tasks/:id/reject  (admin only)
const rejectTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    task.status = "rejected";
    task.aiFeedback = req.body.reason || "Task rejected by admin.";
    await task.save();
    res.json({ message: "Task rejected", task });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/tasks/stats  — weekly bar chart data
const getTaskStats = async (req, res) => {
  try {
    const days = 7;
    const stats = [];
    for (let i = days - 1; i >= 0; i--) {
      const start = new Date(); start.setDate(start.getDate() - i); start.setHours(0, 0, 0, 0);
      const end = new Date(); end.setDate(end.getDate() - i); end.setHours(23, 59, 59, 999);
      const filter = { status: "approved", updatedAt: { $gte: start, $lte: end } };
      if (req.user.role === "ambassador") filter.assignedTo = req.user.id;
      const count = await Task.countDocuments(filter);
      stats.push({ date: start.toLocaleDateString("en-US", { weekday: "short" }), count });
    }
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/tasks/demo/generate  (admin only) - Generate demo tasks for recording
const generateDemoTasks = async (req, res) => {
  try {
    // Find or create demo user (alice - ambassador account)
    let demoUser = await User.findOne({ email: "alice@campus.demo" });
    
    if (!demoUser) {
      demoUser = await User.create({
        name: "Alice Ambassador",
        email: "alice@campus.demo",
        password: "demo123456", // Will be hashed by pre-save hook
        role: "ambassador",
        points: 0,
        avatar: "🎯"
      });
    }

    // Demo tasks with realistic scenarios
    const demoTasks = [
      {
        title: "Post About Campus Event",
        description: "Share a post on Instagram about the upcoming tech symposium with event details, location, and date. Use @campus hashtags and encourage friends to join.",
        category: "social_media",
        points: 50,
        assignedTo: demoUser._id,
        createdBy: req.user.id,
      },
      {
        title: "Recruit 5 Friends for Ambassador Program",
        description: "Contact and encourage at least 5 peers to join the campus ambassador program. Share the benefits and provide them with the application link.",
        category: "recruitment",
        points: 75,
        assignedTo: demoUser._id,
        createdBy: req.user.id,
      },
      {
        title: "Organize a Campus Awareness Event",
        description: "Plan and conduct a small event or workshop on campus to raise awareness about a campus initiative. Include photos and attendance details.",
        category: "event",
        points: 100,
        assignedTo: demoUser._id,
        createdBy: req.user.id,
      },
      {
        title: "Create Engaging Campus Content",
        description: "Create and share educational or entertaining content about campus life (video, carousel, or story) on social media. Focus on student engagement and reach.",
        category: "content",
        points: 60,
        assignedTo: demoUser._id,
        createdBy: req.user.id,
      }
    ];

    // Remove old demo tasks for the same account to prevent duplicate demo data
    await Task.deleteMany({
      assignedTo: demoUser._id,
      title: { $in: demoTasks.map((task) => task.title) },
    });

    const createdTasks = await Task.insertMany(demoTasks);

    res.status(201).json({
      message: `✅ Demo setup complete! Alice account created/updated.`,
      demoUser: { id: demoUser._id, name: demoUser.name, email: demoUser.email, points: demoUser.points },
      demoTasks: createdTasks,
      loginCredentials: {
        email: "alice@campus.demo",
        password: "demo123456",
        note: "Use this to test task submission and AI feedback"
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Error generating demo tasks", error: err.message });
  }
};

// POST /api/tasks/demo/submit-sample  (admin) - Submit a pre-filled sample task for quick demo
const submitSampleTask = async (req, res) => {
  try {
    const { taskId } = req.body;
    const task = await Task.findById(taskId);
    
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Auto-fill with sample proof
    const sampleProofs = {
      social_media: {
        url: "https://www.instagram.com/p/sample123",
        description: "Successfully posted about the tech symposium on Instagram! Got 45 likes and 12 shares. Reached over 200 students in the community. Used relevant hashtags #CampusTech #StudentLife #TechEvent"
      },
      recruitment: {
        url: "https://docs.google.com/document/d/sample",
        description: "Contacted Sarah, Mike, Jessica, Priya, and Arun. All showed interest! Shared the application link with them and explained the ambassador benefits and opportunities."
      },
      event: {
        url: "https://drive.google.com/drive/folders/sample",
        description: "Organized a 2-hour workshop with 35 attendees! Covered career development and networking tips. Participants gave positive feedback. Photos uploaded to shared drive."
      },
      content: {
        url: "https://www.youtube.com/watch?v=sample",
        description: "Created and posted a 60-second video about campus life. It received 180 views, 23 likes, and 5 comments. Very engaged audience response!"
      }
    };

    const proof = sampleProofs[task.category] || sampleProofs.social_media;
    
    task.proof = { 
      url: proof.url, 
      description: proof.description, 
      submittedAt: new Date() 
    };
    task.status = "submitted";
    await task.save();

    // Run AI evaluation immediately for demo
    const aiResult = await evaluateTask({
      proofDescription: task.proof.description,
      proofUrl: task.proof.url,
      taskDescription: task.description,
      taskCategory: task.category,
    });

    res.json({
      message: "Sample task submitted and AI evaluation complete!",
      task,
      aiScore: aiResult.score,
      aiFeedback: aiResult.feedback,
      aiBreakdown: aiResult.breakdown
    });
  } catch (err) {
    res.status(500).json({ message: "Error submitting sample task", error: err.message });
  }
};

module.exports = { getTasks, createTask, submitTask, approveTask, rejectTask, getTaskStats, generateDemoTasks, submitSampleTask };

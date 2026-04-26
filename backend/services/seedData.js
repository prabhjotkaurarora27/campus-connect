const User = require("../models/User");
const Task = require("../models/Task");

const seedData = async () => {
  try {
    const existingAdmin = await User.findOne({ email: "admin@campus.com" });
    if (existingAdmin) {
      console.log("ℹ️  Demo data already seeded, skipping.");
      return;
    }

    console.log("🌱 Seeding demo data...");

    // Create users
    const admin = await User.create({
      name: "Admin User",
      email: "admin@campus.com",
      password: "admin123",
      role: "admin",
      points: 0,
      badges: [],
    });

    const alice = await User.create({
      name: "Alice Johnson",
      email: "alice@campus.com",
      password: "pass123",
      role: "ambassador",
      points: 340,
      badges: ["first_task", "five_tasks", "points_100"],
      streak: 7,
    });

    const bob = await User.create({
      name: "Bob Smith",
      email: "bob@campus.com",
      password: "pass123",
      role: "ambassador",
      points: 210,
      badges: ["first_task", "five_tasks"],
      streak: 5,
    });

    const carol = await User.create({
      name: "Carol Williams",
      email: "carol@campus.com",
      password: "pass123",
      role: "ambassador",
      points: 160,
      badges: ["first_task"],
      streak: 3,
    });

    const david = await User.create({
      name: "David Lee",
      email: "david@campus.com",
      password: "pass123",
      role: "ambassador",
      points: 80,
      badges: ["first_task"],
      streak: 2,
    });

    // Create tasks
    const now = new Date();
    const pastDate = (daysAgo) => new Date(now - daysAgo * 24 * 60 * 60 * 1000);
    const futureDate = (daysAhead) => new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);

    await Task.create([
      {
        title: "Instagram Campus Awareness Post",
        description: "Create and post 3 Instagram stories promoting our campus tech festival. Use official hashtags and tag department accounts.",
        category: "social_media",
        points: 50,
        deadline: pastDate(5),
        assignedTo: alice._id,
        createdBy: admin._id,
        status: "approved",
        proof: {
          url: "https://instagram.com/p/demo123",
          description: "Posted 3 Instagram stories promoting the campus tech festival. Successfully reached 500+ students and generated 200+ engagement interactions with our campaign hashtags.",
          submittedAt: pastDate(6),
        },
        aiScore: 88,
        aiFeedback: "Excellent submission! Very detailed and well-documented. Your engagement numbers are impressive.",
        aiBreakdown: { descriptionQuality: 30, keywordRichness: 20, positiveLanguage: 10, proofProvided: 20, categoryBonus: 10, negativePenalty: 0 },
      },
      {
        title: "LinkedIn Recruitment Drive Post",
        description: "Write a professional LinkedIn post about our ambassador program to recruit new members from the engineering batch.",
        category: "recruitment",
        points: 60,
        deadline: pastDate(3),
        assignedTo: bob._id,
        createdBy: admin._id,
        status: "approved",
        proof: {
          url: "https://linkedin.com/posts/demo456",
          description: "Created a LinkedIn post about the ambassador program. The post received 45 likes and 12 comments from engineering students. Successfully connected with 5 potential new ambassadors.",
          submittedAt: pastDate(4),
        },
        aiScore: 82,
        aiFeedback: "Good work! A few improvements could make this outstanding. Consider adding more specific metrics on reach.",
        aiBreakdown: { descriptionQuality: 25, keywordRichness: 18, positiveLanguage: 10, proofProvided: 20, categoryBonus: 9, negativePenalty: 0 },
      },
      {
        title: "Tech Talk Event Coordination",
        description: "Organize and host a 1-hour virtual tech talk with at least 30 attendees from your campus.",
        category: "event",
        points: 80,
        deadline: pastDate(1),
        assignedTo: carol._id,
        createdBy: admin._id,
        status: "approved",
        proof: {
          url: "https://drive.google.com/file/d/demo789",
          description: "Hosted a successful tech talk on Web3 with 42 attendees. Recorded the session and shared the drive link. Participants rated the event 4.5/5.",
          submittedAt: pastDate(2),
        },
        aiScore: 91,
        aiFeedback: "Excellent submission! Very detailed and well-documented. Outstanding attendance and feedback scores!",
        aiBreakdown: { descriptionQuality: 30, keywordRichness: 22, positiveLanguage: 15, proofProvided: 20, categoryBonus: 8, negativePenalty: 0 },
      },
      {
        title: "YouTube Tutorial Series",
        description: "Create 2 YouTube tutorial videos (5+ mins each) about our product/platform for student audiences.",
        category: "content",
        points: 100,
        deadline: futureDate(3),
        assignedTo: alice._id,
        createdBy: admin._id,
        status: "submitted",
        proof: {
          url: "https://youtube.com/watch?v=demoABC",
          description: "Uploaded 2 tutorial videos on YouTube. First video covers getting started, second covers advanced features. Combined views: 350+ in first 48 hours.",
          submittedAt: pastDate(1),
        },
        aiScore: null,
        aiFeedback: "",
        aiBreakdown: {},
      },
      {
        title: "College Community Outreach",
        description: "Visit 2 different college departments and introduce our program to at least 50 students. Collect sign-up forms.",
        category: "outreach",
        points: 70,
        deadline: futureDate(5),
        assignedTo: david._id,
        createdBy: admin._id,
        status: "pending",
        proof: {},
      },
      {
        title: "Twitter Engagement Campaign",
        description: "Run a 3-day Twitter campaign with daily posts, reply to community questions, and gain 50+ followers for our account.",
        category: "social_media",
        points: 45,
        deadline: futureDate(7),
        assignedTo: bob._id,
        createdBy: admin._id,
        status: "pending",
        proof: {},
      },
      {
        title: "Newsletter Content Creation",
        description: "Write a 500-word newsletter about campus ambassador program achievements for this month. Include quotes and metrics.",
        category: "content",
        points: 40,
        deadline: futureDate(2),
        assignedTo: carol._id,
        createdBy: admin._id,
        status: "pending",
        proof: {},
      },
    ]);

    console.log("✅ Demo data seeded successfully!");
    console.log("📋 Demo accounts:");
    console.log("   Admin:      admin@campus.com  / admin123");
    console.log("   Ambassador: alice@campus.com  / pass123");
    console.log("   Ambassador: bob@campus.com    / pass123");
    console.log("   Ambassador: carol@campus.com  / pass123");
    console.log("   Ambassador: david@campus.com  / pass123");
  } catch (err) {
    console.error("❌ Seed error:", err.message);
  }
};

module.exports = seedData;

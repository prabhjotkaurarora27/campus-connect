const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ["social_media", "event", "outreach", "content", "recruitment", "other"],
    default: "other"
  },
  points: { type: Number, required: true, default: 10 },
  deadline: { type: Date },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: {
    type: String,
    enum: ["pending", "submitted", "approved", "rejected"],
    default: "pending"
  },
  proof: {
    url: { type: String, default: "" },
    description: { type: String, default: "" },
    submittedAt: { type: Date },
  },
  aiScore: { type: Number, default: null },
  aiFeedback: { type: String, default: "" },
  aiBreakdown: { type: Object, default: {} },
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);

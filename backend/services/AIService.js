/**
 * AIService.js — Rule-based Task Evaluator
 * Scores ambassador task submissions from 0–100
 * OpenAI swap-in ready: just replace evaluateWithRules() logic
 */

const QUALITY_KEYWORDS = [
  "promote", "campaign", "engage", "audience", "reach", "awareness",
  "community", "event", "share", "post", "story", "hashtag", "drive",
  "recruit", "onboard", "connect", "social", "viral", "impact", "growth"
];

const POSITIVE_PHRASES = [
  "successfully", "completed", "achieved", "launched", "collaborated",
  "increased", "generated", "organized", "hosted", "created"
];

const NEGATIVE_SIGNALS = [
  "didn't", "couldn't", "failed", "problem", "issue", "not done"
];

/**
 * Evaluate a task submission
 * @param {Object} submission - { proofDescription, proofUrl, taskDescription, taskCategory }
 * @returns {Object} { score, feedback, breakdown }
 */
const evaluateTask = async (submission) => {
  const { proofDescription = "", proofUrl = "", taskDescription = "", taskCategory = "other" } = submission;

  const fullText = `${proofDescription} ${taskDescription}`.toLowerCase();
  const wordCount = fullText.trim().split(/\s+/).filter(w => w.length > 2).length;

  // === Scoring Breakdown ===

  // 1. Description Quality (0–30 pts)
  let descScore = 0;
  if (wordCount >= 50) descScore = 30;
  else if (wordCount >= 30) descScore = 22;
  else if (wordCount >= 15) descScore = 14;
  else if (wordCount >= 5) descScore = 7;

  // 2. Keyword Richness (0–25 pts)
  const qualityHits = QUALITY_KEYWORDS.filter(kw => fullText.includes(kw)).length;
  const keywordScore = Math.min(25, Math.round((qualityHits / QUALITY_KEYWORDS.length) * 40));

  // 3. Positive Language (0–15 pts)
  const positiveHits = POSITIVE_PHRASES.filter(ph => fullText.includes(ph)).length;
  const positiveScore = Math.min(15, positiveHits * 5);

  // 4. Proof URL presence (0–20 pts)
  let urlScore = 0;
  if (proofUrl && proofUrl.startsWith("http")) {
    urlScore = 15;
    // Extra points for known platforms
    const platforms = ["instagram", "twitter", "linkedin", "facebook", "youtube", "tiktok", "drive", "docs"];
    if (platforms.some(p => proofUrl.toLowerCase().includes(p))) urlScore = 20;
  }

  // 5. Negative signal deduction (-10 pts max)
  const negativeHits = NEGATIVE_SIGNALS.filter(s => fullText.includes(s)).length;
  const negativeDeduction = Math.min(10, negativeHits * 5);

  // 6. Category bonus (0–10 pts)
  const categoryBonuses = {
    social_media: 10, event: 8, recruitment: 9, content: 7, outreach: 6, other: 3
  };
  const categoryBonus = categoryBonuses[taskCategory] || 3;

  const totalRaw = descScore + keywordScore + positiveScore + urlScore - negativeDeduction + categoryBonus;
  const score = Math.max(0, Math.min(100, totalRaw));

  // === Feedback Generation ===
  const feedback = generateFeedback(score, { descScore, keywordScore, urlScore, wordCount, proofUrl });

  return {
    score,
    feedback,
    breakdown: {
      descriptionQuality: descScore,
      keywordRichness: keywordScore,
      positiveLanguage: positiveScore,
      proofProvided: urlScore,
      categoryBonus,
      negativePenalty: -negativeDeduction,
    }
  };
};

const generateFeedback = (score, { descScore, keywordScore, urlScore, wordCount, proofUrl }) => {
  const tips = [];

  if (wordCount < 20) tips.push("Add more detail to your submission description.");
  if (keywordScore < 10) tips.push("Use more engagement-related keywords (e.g., promote, reach, community).");
  if (!proofUrl) tips.push("Attach a proof URL (social media link, drive link, etc.) for higher scores.");
  if (urlScore > 0 && !["instagram","twitter","linkedin","youtube"].some(p => proofUrl?.includes(p))) {
    tips.push("Linking to a major platform (Instagram, LinkedIn, YouTube) boosts credibility.");
  }

  let summary = "";
  if (score >= 85) summary = "Excellent submission! Very detailed and well-documented.";
  else if (score >= 70) summary = "Good work! A few improvements could make this outstanding.";
  else if (score >= 50) summary = "Decent effort. Focus on the suggestions below to improve your score.";
  else summary = "Needs significant improvement. Make sure to provide detailed proof and description.";

  return tips.length > 0 ? `${summary} Suggestions: ${tips.join(" ")}` : summary;
};

// OpenAI stub — swap in when API key is available
const evaluateWithOpenAI = async (submission) => {
  if (!process.env.OPENAI_API_KEY) {
    return evaluateTask(submission);
  }
  // TODO: OpenAI integration
  // const { OpenAI } = require("openai");
  // const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // ... call GPT-4 with structured prompt
  return evaluateTask(submission);
};

module.exports = { evaluateTask: evaluateWithOpenAI };

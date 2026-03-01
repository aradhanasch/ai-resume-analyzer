import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home Route (for testing in browser)
app.get("/", (req, res) => {
  res.json({
    message: "AI Resume Analyzer API is running 🚀"
  });
});

// Resume Analysis Route
app.post("/analyze", (req, res) => {
  const { resume } = req.body;

  if (!resume) {
    return res.status(400).json({
      error: "Resume text is required"
    });
  }

  let score = 50;
  let suggestions = [];

  // Skill checks
  if (resume.toLowerCase().includes("react")) {
    score += 10;
  } else {
    suggestions.push("Add React to your skills section");
  }

  if (resume.toLowerCase().includes("node")) {
    score += 10;
  } else {
    suggestions.push("Mention Node.js experience");
  }

  if (resume.toLowerCase().includes("mongodb")) {
    score += 10;
  } else {
    suggestions.push("Include database knowledge like MongoDB");
  }

  if (resume.toLowerCase().includes("projects")) {
    score += 10;
  } else {
    suggestions.push("Add project experience");
  }

  // Final response
  res.json({
    success: true,
    score: Math.min(score, 100),
    suggestions,
    message: "Resume analyzed successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
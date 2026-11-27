const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    project: "PersonaForge",
    message: "Welcome to PersonaForge API",
    version: "1.0.0"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PersonaForge backend is running!",
    timestamp: new Date().toISOString()
  });
});

// Create profile
app.post("/api/profiles", (req, res) => {
  try {
    const {
      name, role, bio, image, location, email,
      github, linkedin, portfolio, skills, theme
    } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required."
      });
    }

    if (!bio || typeof bio !== "string" || !bio.trim()) {
      return res.status(400).json({
        success: false,
        message: "Bio is required."
      });
    }

    if (skills !== undefined && !Array.isArray(skills)) {
      return res.status(400).json({
        success: false,
        message: "Skills must be an array."
      });
    }

    const profile = {
      id: Date.now().toString(),
      name: name.trim(),
      role: role || "Professional",
      bio: bio.trim(),
      image: image || "",
      location: location || "",
      email: email || "",
      github: github || "",
      linkedin: linkedin || "",
      portfolio: portfolio || "",
      skills: skills || [],
      theme: theme || "violet",
      createdAt: new Date().toISOString()
    };

    console.log("New profile created:", profile);

    return res.status(201).json({
      success: true,
      message: "Profile created successfully!",
      data: profile
    });

  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error."
    });
  }
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// Start server
app.listen(PORT, () => {
  console.log("================================");
  console.log("     PERSONAFORGE API SERVER");
  console.log("================================");
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log("Status: RUNNING");
  console.log("================================");
});

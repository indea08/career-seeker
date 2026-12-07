const express = require("express");
const cors = require("cors");
const path = require("node:path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
  quiet: true,
});

const db = require("./config/db");
const applicationRoutes = require("./routes/applications");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);

app.use(express.json());

// Root endpoint
app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Career Seeker API!",
    status: "running",
  });
});

// Application health endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    application: "Career Seeker",
    status: "healthy",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Database health endpoint
app.get("/api/health/db", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.status(200).json({
      status: "healthy",
      database: "connected",
    });
  } catch (error) {
    console.error("Database health check failed:", error.code);

    res.status(503).json({
      status: "unhealthy",
      database: "disconnected",
    });
  }
});

// Application API routes
app.use("/api/applications", applicationRoutes);

// Serve the Vue frontend
app.use(express.static(path.join(__dirname, "public")));

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log("Career Seeker backend is running!");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

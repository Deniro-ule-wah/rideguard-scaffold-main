// server.js
import express from "express";
import dotenv from "dotenv";
import prisma from "./db.js"; // Prisma client (ESM import)

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

/**
 * Health Check Route
 */
app.get("/", (req, res) => {
  res.send("🚀 RideGuard server is running...");
});

/**
 * ===============================
 * USERS ROUTES
 * ===============================
 */

// Get All Users
app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Create New User
app.post("/users", async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    const newUser = await prisma.user.create({
      data: { email, name },
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error("❌ Error creating user:", error);
    res.status(500).json({ error: "Failed to create user" });
  }
});

// Alias for Signup (frontend can POST /signup)
app.post("/signup", async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    // Prevent duplicate signup
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const newUser = await prisma.user.create({
      data: { email, name },
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error("❌ Error during signup:", error);
    res.status(500).json({ error: "Signup failed" });
  }
});

// Get User by ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("❌ Error fetching user:", error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// Update User
app.put("/users/:id", async (req, res) => {
  try {
    const { email, name } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { email, name },
    });

    res.json(updatedUser);
  } catch (error) {
    console.error("❌ Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
});

// Delete User
app.delete("/users/:id", async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: Number(req.params.id) },
    });

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting user:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
});

/**
 * ===============================
 * RATINGS ROUTES
 * ===============================
 */

// Submit a rating (only for registered users)
app.post("/ratings", async (req, res) => {
  try {
    const { rideId, driverId, userId, score, comment } = req.body;

    if (!rideId || !driverId || !userId || !score) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const rating = await prisma.driverRating.create({
      data: { rideId, driverId, userId, score, comment },
    });

    res.status(201).json(rating);
  } catch (error) {
    console.error("❌ Error submitting rating:", error);
    res.status(500).json({ error: "Failed to submit rating" });
  }
});

// Get all ratings for a driver + average score
app.get("/drivers/:id/ratings", async (req, res) => {
  try {
    const driverId = parseInt(req.params.id);

    const ratings = await prisma.driverRating.findMany({
      where: { driverId },
    });

    const avgScore =
      ratings.reduce((acc, r) => acc + r.score, 0) / (ratings.length || 1);

    res.json({ ratings, averageScore: avgScore });
  } catch (error) {
    console.error("❌ Error fetching driver ratings:", error);
    res.status(500).json({ error: "Failed to fetch driver ratings" });
  }
});

/**
 * Start Server
 */
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// server.js
const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

// --------------------
// Health check
// --------------------
app.get("/", (req, res) => {
  res.json({ message: "RideGuard API is running 🚀" });
});

// --------------------
// USERS
// --------------------
app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { rides: true, insurance: true, subscription: true },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/users", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const user = await prisma.user.create({
      data: { name, email, phone, password },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// RIDES
// --------------------
app.get("/rides", async (req, res) => {
  try {
    const rides = await prisma.ride.findMany({
      include: { user: true },
    });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/rides", async (req, res) => {
  try {
    const { pickup, destination, userId } = req.body;
    const ride = await prisma.ride.create({
      data: { pickup, destination, userId },
    });
    res.json(ride);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// DRIVER RATINGS
// --------------------
app.get("/ratings", async (req, res) => {
  try {
    const ratings = await prisma.driverRating.findMany({
      include: { driver: true, user: true, ride: true },
    });
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/ratings", async (req, res) => {
  try {
    const { rideId, driverId, userId, score, comment } = req.body;
    const rating = await prisma.driverRating.create({
      data: { rideId, driverId, userId, score, comment },
    });
    res.json(rating);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// Start server
// --------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 RideGuard backend running on http://localhost:${PORT}`);
});

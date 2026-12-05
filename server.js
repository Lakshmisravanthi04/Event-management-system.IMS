
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

const client = new MongoClient(process.env.MONGODB_URI);

let db;

// Connect to MongoDB
async function startServer() {
  try {
    await client.connect();
    db = client.db("event_managment");

    console.log("MongoDB connected successfully!");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on http://localhost:5000");
    });
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
  }
}

// Home route
app.get("/", (req, res) => {
  res.send("Event Management System API is running!");
});

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend is working successfully!"
  });
});

// Get all events
app.get("/api/events", async (req, res) => {
  try {
    const events = await db.collection("events").find().toArray();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
});

// Add a new event
app.post("/api/events", async (req, res) => {
  try {
    const newEvent = req.body;

    const result = await db.collection("events").insertOne(newEvent);

    res.json({
      message: "Event added successfully!",
      eventId: result.insertedId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Register a participant for an event
app.post("/api/registrations", async (req, res) => {
  try {
    const { participantName, email, phone, eventId } = req.body;

    const newRegistration = {
      participantName,
      email,
      phone,
      eventId,
      registeredAt: new Date()
    };

    const result = await db.collection("registrations").insertOne(newRegistration);

    res.json({
      message: "Registered successfully!",
      registrationId: result.insertedId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all registrations (useful for admin reporting)
app.get("/api/registrations", async (req, res) => {
  try {
    const registrations = await db.collection("registrations").find().toArray();
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch registrations" });
  }
});
startServer();

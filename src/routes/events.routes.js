const express = require("express");
const router = express.Router();
const {
  createEvent,
  getEventById,
  getEvents,
  updateEvent,
  deleteEvent
} = require("../controllers/events.controller");

// CREATE Event
router.post("/events", createEvent);

// GET Events (with pagination) - must be before :id route
router.get("/events", getEvents);

// GET Event by ID
router.get("/events/:id", getEventById);

// UPDATE Event
router.put("/events/:id", updateEvent);

// DELETE Event
router.delete("/events/:id", deleteEvent);

module.exports = router;

const { ObjectId } = require("mongodb");

// Validation Function
function validateEvent(data) {
  // name check
  if (!data.name) {
    return "name is required";
  }

  if (typeof data.name !== "string") {
    return "name must be a string";
  }
  // rigor_rank check
  if (data.rigor_rank && typeof data.rigor_rank !== "number") {
    return "rigor_rank must be a number";
  }
  return null; // sab sahi
}
// Create Event
exports.createEvent = async (req, res) => {
  try {
    const error = validateEvent(req.body);

    if (error) {
      return res.status(400).json({ error });
    }
    const db = req.app.locals.db;
    const result = await db.collection("events").insertOne(req.body);

    res.status(201).json({
      message: "Event created successfully",
      data: result
    });
  } catch (err) {
    res.status(500).json({
      error: "Internal server error"
    });
  }
};
//Get Event by ID
exports.getEventById = async (req, res) => {
  try {
    const db = req.app.locals.db;
    const event = await db.collection("events").findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({
      error: "Invalid ID or server error"
    });
  }
};
// Get Events (Pagination)
exports.getEvents = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const limit = parseInt(req.query.limit) || 5;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    // Optional filters (e.g., ?type=event)
    const query = {};
    if (req.query.type) {
      query.type = req.query.type;
    }

    const events = await db
      .collection("events")
      .find(query)
      .skip(skip)
      .limit(limit)
      .toArray();

    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
// Update Event
exports.updateEvent = async (req, res) => {
  try {
    const error = validateEvent(req.body);
    if (error) {
      return res.status(400).json({ error });
    }
    const db = req.app.locals.db;
    const result = await db.collection("events").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json({ message: "Event updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
// Delete Event
exports.deleteEvent = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const result = await db.collection("events").deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

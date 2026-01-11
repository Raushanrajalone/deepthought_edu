const express = require("express");
const connectDB = require("./db");
const eventRoutes = require("./routes/events.routes");

const app = express();
const PORT = 3000;

// JSON data read karne ke liye
app.use(express.json());

// Test route (check server working or not)
app.get("/", (req, res) => {
  res.send("Server is running");
});

// MongoDB connect and start server
connectDB()
  .then((db) => {
    app.locals.db = db;
    console.log("Database attached to webapp");
    
    // Event Routes - after DB connection
    app.use("/api/v3/app", eventRoutes);

    // Server start
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection error", err);
    process.exit(1);
  });


const { MongoClient } = require("mongodb");

// MongoDB URL (local MongoDB)
const MONGO_URL = "mongodb://127.0.0.1:27017";

// Database name (kuch bhi rakh sakte ho)
const DB_NAME = "dt_assignment";

let db;

async function connectDB() {
  if (db) return db;

  const client = new MongoClient(MONGO_URL);
  await client.connect();

  console.log("MongoDB connected successfully");

  db = client.db(DB_NAME);
  return db;
}

module.exports = connectDB;

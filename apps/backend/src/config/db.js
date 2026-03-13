const mongoose = require("mongoose");
const { MONGO_URI } = require("./env");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...",MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.log("Retrying DB...");
    setTimeout(connectDB, 5000);
  }
};

module.exports = connectDB;
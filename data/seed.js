/** @format */

import mongoose from "mongoose";
import data from "./mock.js";
import Task from "../models/Task.js";
import * as dotenv from "dotenv";
dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("🚀 Connected to MongoDB");

    await Task.deleteMany({});
    console.log("🗑️ All tasks deleted");

    await Task.insertMany(data);
    console.log("📌 New tasks inserted");
  } catch (err) {
    console.error("❌ Seed Error:", err);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
    process.exit(0);
  }
}

seed();

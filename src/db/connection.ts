import mongoose from "mongoose";
import { config } from "../config/index.js";
import ora from "ora";

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  const spinner = ora("Connecting to MongoDB...").start();

  try {
    await mongoose.connect(config.mongodb.uri);
    isConnected = true;
    spinner.succeed("MongoDB connected successfully");
  } catch (error) {
    spinner.fail("Failed to connect to MongoDB");
    console.error(error);
    process.exit(1);
  }
}

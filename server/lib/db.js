import mongoose from "mongoose";

// Connect to the MongoDB database (MongoDB Atlas).
export const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("Database connected")
    );

    // The database name "quick-chat" is appended to the Atlas cluster URI.
    await mongoose.connect(`${process.env.MONGODB_URI}/quick-chat`);
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

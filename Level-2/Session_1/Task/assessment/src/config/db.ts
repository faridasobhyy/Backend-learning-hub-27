import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  // TODO: connect with mongoose, log success
  // TODO: on failure log the error and exit the process (process.exit(1))
  try {
    await mongoose.connect(process.env.MONGO_URI!);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

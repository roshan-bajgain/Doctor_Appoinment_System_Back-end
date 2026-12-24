import mongoose from "mongoose";

let connecting = null;

mongoose.connection.on("connected", () => {
  console.log("Database connected");
});

// Safe to call on every request: reuses an open connection, shares one that is
// already being opened, and tries again if the last attempt failed.
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  if (!connecting) {
    connecting = mongoose
      .connect(`${process.env.MONGODB_URL}/prescripto`, {
        serverSelectionTimeoutMS: 8000,
      })
      .finally(() => {
        connecting = null;
      });
  }
  await connecting;
};

export default connectDB;

import mongoose from "mongoose";

export const connectDB = async () => {
    const uri = process.env.MONGODB_URI || process.env.MDB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI or MDB_URI must be configured");
    }

    try {
        await mongoose.connect(uri);
        console.log("MongoDB connected");
    }
    catch (err) {
        console.error("MongoDB connection failed:", err);
        throw err;
    }
};

export default connectDB;
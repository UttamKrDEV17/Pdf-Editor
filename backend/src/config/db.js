import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        const now = new Date();
        console.log(`DB connected successfully at ${now.toLocaleString()}`);
    }catch (error) {
        console.log("Error in DB connection", error);
    }
}
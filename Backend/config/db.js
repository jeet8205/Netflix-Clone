import mongoose from "mongoose";

export async function connectToDB() {
    try {
        const con = await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB is connected to: ", con.connection.host);
    } catch (error) {
        console.log("Error connecting to MongoDB: ", error);
        process.exit(1);
    }
}
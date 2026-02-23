import mongoose from "mongoose";
import dotenv from "dotenv";
import doctorModel from "./models/doctorModel.js";

dotenv.config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("DB Connected");

        const count = await doctorModel.countDocuments({});
        console.log(`Total Doctors in DB: ${count}`);

        const doctors = await doctorModel.find({});
        doctors.forEach(doc => {
            console.log(`- Name: ${doc.name}, ID: ${doc._id}`);
        });

        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
}

checkDB();

import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import doctorModel from "./models/doctorModel.js";

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`)
        console.log("DB Connected for Seeding");

        // Hash password "password123"
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        const doctors = [
            {
                _id: 'doc1',
                name: 'Dr. Richard James',
                email: 'doc1@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc1.png',
                speciality: 'General physician',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
                fees: 50,
                address: {
                    line1: '17th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc2',
                name: 'Dr. Emily Larson',
                email: 'doc2@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc2.png',
                speciality: 'Gynecologist',
                degree: 'MBBS',
                experience: '3 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 60,
                address: {
                    line1: '27th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc3',
                name: 'Dr. Sarah Patel',
                email: 'doc3@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc3.png',
                speciality: 'Dermatologist',
                degree: 'MBBS',
                experience: '1 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 30,
                address: {
                    line1: '37th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc4',
                name: 'Dr. Christopher Lee',
                email: 'doc4@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc4.png',
                speciality: 'Pediatricians',
                degree: 'MBBS',
                experience: '2 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 40,
                address: {
                    line1: '47th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc5',
                name: 'Dr. Jennifer Garcia',
                email: 'doc5@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc5.png',
                speciality: 'Neurologist',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '57th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc6',
                name: 'Dr. Andrew Williams',
                email: 'doc6@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc6.png',
                speciality: 'Neurologist',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '57th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc7',
                name: 'Dr. Christopher Davis',
                email: 'doc7@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc7.png',
                speciality: 'General physician',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '17th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc8',
                name: 'Dr. Timothy White',
                email: 'doc8@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc8.png',
                speciality: 'Gynecologist',
                degree: 'MBBS',
                experience: '3 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 60,
                address: {
                    line1: '27th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc9',
                name: 'Dr. Ava Mitchell',
                email: 'doc9@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc9.png',
                speciality: 'Dermatologist',
                degree: 'MBBS',
                experience: '1 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 30,
                address: {
                    line1: '37th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc10',
                name: 'Dr. Jeffrey King',
                email: 'doc10@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc10.png',
                speciality: 'Pediatricians',
                degree: 'MBBS',
                experience: '2 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 40,
                address: {
                    line1: '47th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc11',
                name: 'Dr. Zoe Kelly',
                email: 'doc11@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc11.png',
                speciality: 'Neurologist',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '57th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc12',
                name: 'Dr. Patrick Harris',
                email: 'doc12@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc12.png',
                speciality: 'Neurologist',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '57th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc13',
                name: 'Dr. Chloe Evans',
                email: 'doc13@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc13.png',
                speciality: 'General physician',
                degree: 'MBBS',
                experience: '4 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 50,
                address: {
                    line1: '17th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc14',
                name: 'Dr. Ryan Martinez',
                email: 'doc14@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc14.png',
                speciality: 'Gynecologist',
                degree: 'MBBS',
                experience: '3 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 60,
                address: {
                    line1: '27th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc15',
                name: 'Dr. Amelia Hill',
                email: 'doc15@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc15.png',
                speciality: 'Dermatologist',
                degree: 'MBBS',
                experience: '1 Years',
                about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care...',
                fees: 30,
                address: {
                    line1: '37th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            },
            {
                _id: 'doc16',
                name: 'Dr. William Mark',
                email: 'doc16@prescripto.com',
                password: hashedPassword,
                image: 'http://localhost:4000/images/doc10.png', // Reusing doc10 image as placeholder
                speciality: 'Dentist',
                degree: 'BDS',
                experience: '5 Years',
                about: 'Dr. William Mark is an experienced dentist focusing on comprehensive dental care, root canals, and cosmetic dentistry.',
                fees: 45,
                address: {
                    line1: '57th Cross, Richmond',
                    line2: 'Circle, Ring Road, London'
                },
                slots_booked: {},
                available: true,
                date: Date.now()
            }
        ]

        await doctorModel.deleteMany({});
        console.log("Cleared Doctor Collection");

        await doctorModel.insertMany(doctors);
        console.log("Doctors Seeded Successfully with Hashed Passwords");

        process.exit();
    } catch (error) {
        console.error("Error seeding DB:", error);
        process.exit(1);
    }
}

seedDB();

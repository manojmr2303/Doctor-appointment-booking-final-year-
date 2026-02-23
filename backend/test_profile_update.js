import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import 'dotenv/config';

// Hardcoded for testing
const backendUrl = 'http://localhost:4000';
// We need a valid user token. We'll register a temp user/login to get one.
const tempUser = {
    name: "Test Profile User",
    email: `profiletest${Date.now()}@example.com`,
    password: "password123"
}

// Create a dummy image file for testing
const dummyImagePath = './test_image.jpg';
if (!fs.existsSync(dummyImagePath)) {
    fs.writeFileSync(dummyImagePath, 'fake image content');
}

const testProfileUpdate = async () => {
    try {
        // 1. Register User
        console.log("Registering temp user...");
        const regRes = await axios.post(backendUrl + '/api/user/register', tempUser);
        const token = regRes.data.token;
        if (!token) throw new Error("Registration failed, no token");
        console.log("User registered. Token acquired.");

        // 2. Test Update WITH Image
        console.log("\n--- Test 3: Update with Image ---");
        const formData = new FormData();
        formData.append('name', 'Updated Name With Image');
        formData.append('phone', '1234567890');
        formData.append('dob', '2000-01-01');
        formData.append('gender', 'Male');
        formData.append('address', JSON.stringify({ line1: "Street 1", line2: "Area 2" }));
        formData.append('image', fs.createReadStream(dummyImagePath));

        try {
            const res = await axios.post(backendUrl + '/api/user/update-profile', formData, {
                headers: { ...formData.getHeaders(), token }
            });
            console.log("Test 3 Result:", res.data);
        } catch (e) {
            console.error("Test 3 Failed:", e.response ? e.response.status : e.message);
            if (e.response && e.response.data) console.log("Response Data:", e.response.data);
        }

    } catch (error) {
        console.error("Setup Error:", error.message);
    }
}

testProfileUpdate();

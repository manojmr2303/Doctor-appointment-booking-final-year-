import axios from 'axios';
import 'dotenv/config';

// Hardcoded for testing - assuming local server
const backendUrl = 'http://localhost:4000';
const adminEmail = process.env.ADMIN_EMAIL || 'admin@prescripto.com'; // Default from seed if not in env
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

const testAvailability = async () => {
    try {
        // 1. Login Admin
        console.log("Logging in Admin...");
        const loginRes = await axios.post(backendUrl + '/api/admin/login', {
            email: adminEmail,
            password: adminPassword
        });

        if (!loginRes.data.success) {
            console.error("Admin Login Failed:", loginRes.data.message);
            return;
        }

        const aToken = loginRes.data.token;
        console.log("Admin Logged In. Token received.");

        // 2. Get All Doctors
        console.log("Fetching Doctors...");
        const docsRes = await axios.post(backendUrl + '/api/admin/all-doctors', {}, {
            headers: { aToken }
        });

        if (!docsRes.data.success || docsRes.data.doctors.length === 0) {
            console.error("No doctors found or fetch failed.");
            return;
        }

        const doctor = docsRes.data.doctors[0];
        console.log(`Testing with Doctor: ${doctor.name} (ID: ${doctor._id})`);
        console.log(`Current Availability: ${doctor.available}`);

        // 3. Toggle Availability
        console.log("Toggling Availability...");
        const toggleRes = await axios.post(backendUrl + '/api/admin/change-availability',
            { docId: doctor._id },
            { headers: { aToken } }
        );

        console.log("Toggle Response:", toggleRes.data);

        // 4. Verify Change
        console.log("Verifying Change...");
        const verifyRes = await axios.post(backendUrl + '/api/admin/all-doctors', {}, {
            headers: { aToken }
        });

        const updatedDoctor = verifyRes.data.doctors.find(d => d._id === doctor._id);
        console.log(`New Availability: ${updatedDoctor.available}`);

        if (updatedDoctor.available !== doctor.available) {
            console.log("SUCCESS: Availability toggled correctly.");
        } else {
            console.error("FAILURE: Availability did not change.");
        }

    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) console.log("Response Data:", error.response.data);
    }
}

testAvailability();

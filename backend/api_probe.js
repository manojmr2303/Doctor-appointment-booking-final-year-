import axios from 'axios';

const checkAPI = async () => {
    try {
        console.log("Fetching from http://localhost:4000/api/doctor/list");
        const response = await axios.get('http://localhost:4000/api/doctor/list');

        if (response.data.success) {
            console.log(`API Success. Total Doctors: ${response.data.doctors.length}`);
            response.data.doctors.forEach(doc => {
                console.log(`- Name: ${doc.name}, ID: ${doc._id}`);
            });
        } else {
            console.log("API returned success: false");
        }
    } catch (error) {
        console.error("API Error:", error.message);
    }
}

checkAPI();

// const express = require('express');
// const router = express.Router();

// const { runInference } = require('../ai/inference');
// const Incident = require('../models/Incident'); // only ONCE
// const User = require('../models/User');

// const sendSMS = require('../utils/sendSMS');
// const sendEmail = require('../utils/sendEmail');

// router.get('/test', (req, res) => {
//     res.send("Incidents route is working");
// });
// router.post('/process-video', async (req, res) => {
//     try {
//         // 1️⃣ Run mock AI model
//         const result = runInference();
//         console.log("AI Result:", result);

//         // 2️⃣ Decide if we should save
//         let saveIncident = false;

//         if (result.event !== "Normal" && result.confidence >= 0.8) {
//             saveIncident = true;
//             console.log("✅ Incident detected by AI, ready to save.");
//         } else {
//             console.log("ℹ️ No incident detected or confidence too low.");
//         }

//         // 3️⃣ Force save test incident (optional)
//         // Uncomment the below lines to test Compass
//         /*
//         saveIncident = true;
//         result.event = "TestEvent";
//         result.confidence = 0.99;
//         console.log("🧪 Forcing test incident save");
//         */

//         // 4️⃣ Save incident if needed
//         if (saveIncident) {
//             const incident = new Incident({
//                 cameraId: "CAM_01",
//                 eventType: result.event,
//                 confidence: Number(result.confidence),
//                 videoPath: "/videos/sample.mp4" // 👈 ADD THIS
//             });

//             const saved = await incident.save();
//             console.log("✅ Incident saved to database:", saved);
//         }

//         // 5️⃣ Send response
//         res.json({
//             message: "Video processed",
//             result
//         });

//     } catch (error) {
//         console.error("❌ Error processing video:", error);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });

// // Send notifications as soon as incident is saved
// if (saveIncident) {
//     const incident = new Incident({
//         cameraId: "CAM_01",
//         eventType: result.event,
//         confidence: Number(result.confidence),
//         videoPath: "/videos/sample.mp4"
//     });

//     const saved = await incident.save();
//     console.log("✅ Incident saved to database:", saved);

//     // 🔔 CREATE MESSAGE
//     const message = `🚨 INCIDENT ALERT!
// Camera: ${incident.cameraId}
// Event: ${incident.eventType}
// Confidence: ${incident.confidence}
// Dashboard: http://localhost:3000/dashboard`;

//     // 📱 SEND SMS
//     await sendSMS("YOUR_PHONE_NUMBER", message);

//     // 📧 SEND EMAIL
//     await sendEmail(
//         "YOUR_EMAIL@gmail.com",
//         "🚨 Incident Alert",
//         message
//     );
// }
// // notification ends here ends here



// // I am adding thi so n 29-DEC- 6:47PM
// // ✅ GET ALL INCIDENTS (NEWEST FIRST)
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident
//             .find()
//             .sort({ timestamp: -1 }); // newest first

//         res.json(incidents);
//     } catch (err) {
//         console.error("❌ Failed to fetch incidents:", err);
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });


// module.exports = router;


const express = require('express');
const router = express.Router();

const { runInference } = require('../ai/inference');
const Incident = require('../models/Incident');
const User = require('../models/User');

const sendSMS = require('../utils/sendSMS');
const sendEmail = require('../utils/sendEmail');

router.get('/test', (req, res) => {
    res.send("Incidents route is working");
});

router.post('/process-video', async (req, res) => {
    try {
        // 1️⃣ Run mock AI model
        const result = runInference();
        console.log("AI Result:", result);

        let saveIncident = false;

        if (result.event !== "Normal" && result.confidence >= 0.8) {
            saveIncident = true;
            console.log("✅ Incident detected by AI, ready to save.");
        }

        if (saveIncident) {
            // 2️⃣ Save incident
            const incident = new Incident({
                cameraId: "CAM_01",
                eventType: result.event,
                confidence: Number(result.confidence),
                videoPath: "/videos/sample.mp4"
            });

            const saved = await incident.save();
            console.log("✅ Incident saved to database:", saved);

            // 3️⃣ Create notification message
            const message = `🚨 INCIDENT ALERT!
Camera: ${incident.cameraId}
Event: ${incident.eventType}
Confidence: ${incident.confidence}
Dashboard: http://localhost:3000/dashboard`;

            // 4️⃣ Send notifications
            await sendSMS("YOUR_PHONE_NUMBER", message);
            await sendEmail(
                "YOUR_EMAIL@gmail.com",
                "🚨 Incident Alert",
                message
            );
        }

        res.json({
            message: "Video processed",
            result
        });

    } catch (error) {
        console.error("❌ Error processing video:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

// ✅ GET ALL INCIDENTS
router.get('/', async (req, res) => {
    try {
        const incidents = await Incident.find().sort({ timestamp: -1 });
        res.json(incidents);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch incidents" });
    }
});

module.exports = router;

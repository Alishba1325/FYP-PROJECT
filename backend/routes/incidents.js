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


// const express = require('express');
// const router = express.Router();

// const { runInference } = require('../ai/inference');
// const Incident = require('../models/Incident');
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

//         let saveIncident = false;

//         if (result.event !== "Normal" && result.confidence >= 0.8) {
//             saveIncident = true;
//             console.log("✅ Incident detected by AI, ready to save.");
//         }

//         if (saveIncident) {
//             // 2️⃣ Save incident
//             const incident = new Incident({
//                 cameraId: "CAM_01",
//                 eventType: result.event,
//                 confidence: Number(result.confidence),
//                 videoPath: "/videos/sample.mp4"
//             });

//             const saved = await incident.save();
//             console.log("✅ Incident saved to database:", saved);

//             // 3️⃣ Create notification message
//             const message = `🚨 INCIDENT ALERT!
// Camera: ${incident.cameraId}
// Event: ${incident.eventType}
// Confidence: ${incident.confidence}
// Dashboard: http://localhost:3000/dashboard`;

//             // 4️⃣ Send notifications
//             await sendSMS("YOUR_PHONE_NUMBER", message);
//             await sendEmail(
//                 "YOUR_EMAIL@gmail.com",
//                 "🚨 Incident Alert",
//                 message
//             );
//         }

//         res.json({
//             message: "Video processed",
//             result
//         });

//     } catch (error) {
//         console.error("❌ Error processing video:", error);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });

// // ✅ GET ALL INCIDENTS
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident.find().sort({ timestamp: -1 });
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });

// module.exports = router;



// const express = require('express');
// const router = express.Router();
// const { runInference } = require('../ai/inference');
// const Incident = require('../models/Incident');
// const User = require('../models/User'); // Notification details ke liye
// const sendSMS = require('../utils/sendSMS');
// const sendEmail = require('../utils/sendEmail');

// // 1️⃣ GET ALL INCIDENTS (With Pagination/Limit support)
// router.get('/', async (req, res) => {
//     try {
//         // Humne sorting timestamp -1 rakhi hai taaki latest pehle aaye
//         const incidents = await Incident.find().sort({ timestamp: -1 }).limit(50);
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents archive" });
//     }
// });

// // 2️⃣ PROCESS VIDEO (AI Detection Logic)
// router.post('/process-video', async (req, res) => {
//     try {
//         // AI Inference
//         const result = runInference();
        
//         // Logic: Agar AI alert deta hai aur confidence 80% se zyada hai
//         if (result.event !== "Normal" && result.confidence >= 0.8) {
            
//             const incident = new Incident({
//                 cameraId: req.body.cameraId || "CAM_01", // Dynamic Camera ID
//                 eventType: result.event,
//                 confidence: parseFloat(result.confidence),
//                 videoPath: "/videos/sample.mp4", // Real project mein yahan file path hoga
//                 status: "Pending" // Action tracking ke liye
//             });

//             const saved = await incident.save();

//             // 🔔 SMART NOTIFICATIONS: Admin ka email/phone DB se uthayein
//             const admin = await User.findOne({ role: 'admin' });
            
//             if (admin) {
//                 const message = `🚨 SENTINEL AI ALERT!\nType: ${incident.eventType}\nCam: ${incident.cameraId}\nConfidence: ${Math.round(incident.confidence * 100)}%\nView: http://localhost:3000/incidents`;

//                 // Background mein notifications bhejna (Non-blocking)
//                 Promise.all([
//                     sendSMS(admin.phone, message).catch(e => console.log("SMS Error")),
//                     sendEmail(admin.email, "🚨 Security Breach Detected", message).catch(e => console.log("Email Error"))
//                 ]);
//             }

//             return res.json({ message: "Incident Detected & Saved", incident: saved });
//         }

//         res.json({ message: "Analysis Complete: No threats detected", result });

//     } catch (error) {
//         console.error("❌ Process Error:", error);
//         res.status(500).json({ error: "AI Processing Engine Error" });
//     }
// });

// // 3️⃣ DELETE INCIDENT (Frontend compatibility ke liye zaroori hai)
// router.delete('/:id', async (req, res) => {
//     try {
//         const deleted = await Incident.findByIdAndDelete(req.params.id);
//         if (!deleted) return res.status(404).json({ error: "Record not found" });
        
//         res.json({ message: "Incident log deleted successfully" });
//     } catch (err) {
//         res.status(500).json({ error: "Internal Server Error" });
//     }
// });

// module.exports = router;
  // ... existing imports ...
// const express = require('express');
// const router = express.Router();

// const { runInference } = require('../ai/inference');
// const Incident = require('../models/Incident');

// const sendEmail = require('../utils/sendEmail');
// const sendSMS = require('../utils/sendSMS');

// // ✅ TEST ROUTE
// router.get('/test', (req, res) => {
//     res.send("Incidents route working ✅");
// });

// // ✅ PROCESS VIDEO ROUTE
// router.post('/process-video', async (req, res) => {
//     try {
//         // 1️⃣ Run AI Model
//         const result = runInference();

//         // 2️⃣ Alert Logic
//         if (result.event !== "Normal" && result.confidence >= 0.8) {

//             // Save Incident
//             const incident = new Incident({
//                 cameraId: "CAM_01",
//                 eventType: result.event,
//                 confidence: Number(result.confidence),
//                 videoPath: "/videos/sample.mp4"
//             });

//             await incident.save();

//             // Alert Message
//             const alertMessage = `🚨 SECURITY ALERT
// Event: ${result.event}
// Camera: CAM_01
// Confidence: ${Math.round(result.confidence * 100)}%
// Dashboard: http://localhost:3000/dashboard`;

//             // Send Notifications (non-blocking)
//             sendEmail("admin@example.com", "🚨 Security Alert", alertMessage);
//             sendSMS("+923001234567", alertMessage);

//             console.log("✅ Incident saved & alerts sent");
//         }

//         res.json({ message: "Video processed", result });

//     } catch (error) {
//         console.error("❌ Error:", error);
//         res.status(500).json({ error: "Processing failed" });
//     }
// });

// // ✅ GET ALL INCIDENTS
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident.find().sort({ timestamp: -1 });
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });

// module.exports = router;
 


// const express = require('express');
// const router = express.Router();
// const { spawn } = require('child_process');

// const Incident = require('../models/Incident');
// const sendEmail = require('../utils/sendEmail');
// const sendSMS = require('../utils/sendSMS');

// // ✅ TEST ROUTE
// router.get('/test', (req, res) => {
//     res.send("Incidents route working ✅");
// });

// // ✅ PROCESS VIDEO (OpenCV + AI)
// router.post('/process-video', async (req, res) => {
//     try {
//         // 👇 Video path (later dynamic hoga)
//         const videoPath = "public/videos/sample.mp4";

//         // 🔹 Call Python OpenCV script
//         const python = spawn('python', [
//             'ai/opencv_process.py',
//             videoPath
//         ]);

//         let output = '';

//         python.stdout.on('data', (data) => {
//             output += data.toString();
//         });

//         python.stderr.on('data', (err) => {
//             console.error("Python Error:", err.toString());
//         });

//         python.on('close', async () => {
//             // 🔹 Python se AI result
//             const result = JSON.parse(output);

//             // 🔔 Alert Logic
//             if (result.event !== "Normal" && result.confidence >= 0.8) {

//                 const incident = new Incident({
//                     cameraId: "CAM_01",
//                     eventType: result.event,
//                     confidence: Number(result.confidence),
//                     videoPath: "/videos/sample.mp4"
//                 });

//                 await incident.save();

//                 const alertMessage = `🚨 SECURITY ALERT
// Event: ${result.event}
// Camera: CAM_01
// Confidence: ${Math.round(result.confidence * 100)}%
// Dashboard: http://localhost:3000/dashboard`;

//                 // Non-blocking alerts
//                 sendEmail("admin@example.com", "🚨 Security Alert", alertMessage);
//                 sendSMS("+923001234567", alertMessage);

//                 console.log("✅ Incident saved & alerts sent");
//             }

//             // ✅ Send response to frontend
//             res.json({
//                 message: "Video processed via OpenCV",
//                 result
//             });
//         });

//     } catch (error) {
//         console.error("❌ OpenCV Processing Error:", error);
//         res.status(500).json({ error: "OpenCV processing failed" });
//     }
// });

// // ✅ GET ALL INCIDENTS
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident.find().sort({ timestamp: -1 });
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const { spawn } = require('child_process');

// const Incident = require('../models/Incident');
// const sendEmail = require('../utils/sendEmail');
// const sendSMS = require('../utils/sendSMS');

// // ✅ TEST ROUTE
// router.get('/test', (req, res) => {
//     res.send("Incidents route working ✅");
// });

// // ✅ PROCESS VIDEO (OpenCV + AI)
// router.post('/process-video', async (req, res) => {
//     try {
//         // 👇 Video path (abhi static, baad me upload/live hoga)
//         const videoPath = "public/videos/sample.mp4";

//         // 🔥 FORCE MODE (testing ke liye)
//         // URL: ?force=true
//         const forceMode = req.query.force === "true";

//         // 🔹 Python arguments
//         const pythonArgs = [
//             'ai/opencv_process.py',
//             videoPath
//         ];

//         // Agar force mode ON ho
//         if (forceMode) {
//             pythonArgs.push('force');
//         }

//         // 🔹 Call Python OpenCV script
//         const python = spawn('python', pythonArgs);

//         let output = '';

//         python.stdout.on('data', (data) => {
//             output += data.toString();
//         });

//         python.stderr.on('data', (err) => {
//             console.error("❌ Python Error:", err.toString());
//         });

//         python.on('close', async () => {
//             // 🔹 Python se AI result
//             const result = JSON.parse(output);

//             // 🔔 ALERT LOGIC
//             if (result.event !== "Normal" && result.confidence >= 0.8) {

//                 const incident = new Incident({
//                     cameraId: "CAM_01",
//                     eventType: result.event,
//                     confidence: Number(result.confidence),
//                     videoPath: "/videos/sample.mp4"
//                 });

//                 await incident.save();

//                 const alertMessage = `🚨 SECURITY ALERT
// Event: ${result.event}
// Camera: CAM_01
// Confidence: ${Math.round(result.confidence * 100)}%
// Dashboard: http://localhost:3000/dashboard`;

//                 // 🔔 Non-blocking alerts
//                 sendEmail("alishbajawaid13@gmail.com", "🚨 Security Alert", alertMessage);
//                 sendSMS("+92XXXXXXXXXX", alertMessage);

//                 console.log("✅ Incident saved & alerts sent");
//             }

//             // ✅ Response
//             res.json({
//                 message: "Video processed via OpenCV",
//                 forceMode,
//                 result
//             });
//         });

//     } catch (error) {
//         console.error("❌ OpenCV Processing Error:", error);
//         res.status(500).json({ error: "OpenCV processing failed" });
//     }
// });

// // ✅ GET ALL INCIDENTS
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident.find().sort({ timestamp: -1 });
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const { spawn } = require('child_process');

// const Incident = require('../models/Incident');
// const sendEmail = require('../utils/sendEmail');
// const sendSMS = require('../utils/sendSMS');

// // ✅ TEST ROUTE
// router.get('/test', (req, res) => {
//     res.send("Incidents route working ✅");
// });

// // ✅ PROCESS VIDEO (OpenCV + AI)
// router.post('/process-video', async (req, res) => {
//     try {
//         // 👇 Video path (abhi static, baad me upload/live hoga)
//         const videoPath = "public/videos/sample.mp4";

//         // 🔥 FORCE MODE (testing ke liye)
//         // URL: ?force=true
//         const forceMode = req.query.force === "true";

//         // 🔹 Python arguments
//         const pythonArgs = [
//             'ai/opencv_process.py',
//             videoPath
//         ];

//         // Agar force mode ON ho
//         if (forceMode) {
//             pythonArgs.push('force');
//         }

//         // 🔹 Call Python OpenCV script
//         const python = spawn('python', pythonArgs);

//         let output = '';

//         python.stdout.on('data', (data) => {
//             output += data.toString();
//         });

//         python.stderr.on('data', (err) => {
//             console.error("❌ Python Error:", err.toString());
//         });

//         python.on('close', async () => {
//             // 🔹 Python se AI result
//             const result = JSON.parse(output);

//             // 🔔 ALERT LOGIC
//             if (result.event !== "Normal" && result.confidence >= 0.8) {

//                 const incident = new Incident({
//                     cameraId: "CAM_01",
//                     eventType: result.event,
//                     confidence: Number(result.confidence),
//                     videoPath: "/videos/sample.mp4"
//                 });

//                 await incident.save();

//                 const alertMessage = `🚨 SECURITY ALERT
// Event: ${result.event}
// Camera: CAM_01
// Confidence: ${Math.round(result.confidence * 100)}%
// Dashboard: http://localhost:3000/dashboard`;

//                 // 🔔 Non-blocking alerts
//                 sendEmail("alishbajawaid13@gmail.com", "🚨 Security Alert", alertMessage);
//                 sendSMS("+92XXXXXXXXXX", alertMessage);

//                 console.log("✅ Incident saved & alerts sent");
//             }

//             // ✅ Response
//             res.json({
//                 message: "Incident saved",
//                 result
//             });
//         });

//     } catch (error) {
//         console.error("❌ OpenCV Processing Error:", error);
//         res.status(500).json({ error: "OpenCV processing failed" });
//     }
// });

// // ✅ GET ALL INCIDENTS
// router.get('/', async (req, res) => {
//     try {
//         const incidents = await Incident.find().sort({ timestamp: -1 });
//         res.json(incidents);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch incidents" });
//     }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
// Hum spawn use nahi karenge live monitoring ke liye
const Incident = require('../models/Incident');
const sendEmail = require('../utils/sendEmail');
const sendSMS = require('../utils/sendSMS');

// ✅ TEST ROUTE
router.get('/test', (req, res) => {
    res.send("Incidents route working ✅");
});

// ✅ PROCESS & SAVE INCIDENT (Python se data yahan aayega)
router.post('/process-video', async (req, res) => {
    console.log("📥 Incoming Alert from Python:", req.body);

    try {
        const { event, confidence, video_path, cameraId } = req.body;

        // Validation: Check if data exists
        if (!event || !confidence) {
            return res.status(400).json({ error: "Missing data fields" });
        }

        // 1. Save to MongoDB
        const incident = new Incident({
            cameraId: cameraId || "CAM_01",
            eventType: event,
            confidence: Number(confidence),
            videoPath: video_path || "/videos/sample.mp4"
        });

        await incident.save();

        // 2. Alert Logic
        if (event !== "Normal" && confidence >= 0.6) {
            const alertMessage = `🚨 SECURITY ALERT
            Event: ${event}
            Camera: ${cameraId || "CAM_01"}
            Confidence: ${Math.round(confidence * 100)}%
            Dashboard: http://localhost:3000/`;

            // Non-blocking alerts
            sendEmail("alishbajawaid13@gmail.com", "🚨 Security Alert", alertMessage);
            // sendSMS("+92XXXXXXXXXX", alertMessage); 

            console.log("✅ Incident saved & alerts sent");
        }

        // 3. Send Response back to Python
        res.status(200).json({ 
            message: "Incident logged successfully", 
            id: incident._id 
        });

    } catch (error) {
        console.error("❌ Backend Error:", error);
        res.status(500).json({ error: "Server failed to process incident" });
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
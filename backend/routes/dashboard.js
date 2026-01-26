// const express = require('express');
// const router = express.Router();
// const authMiddleware = require('../middleware/auth'); // not authMiddleware
//  // Tumhara JWT middleware

// // Protected route
// router.get('/', authMiddleware, (req, res) => {
//   // req.user me token se decoded user info milegi
//   res.json({
//     message: 'Welcome to your dashboard!',
//     user: req.user // id field is included from token
//   });
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Incident = require('../models/Incident'); // Aapka Incident model

// Protected Dashboard Route
router.get('/', authMiddleware, async (req, res) => {
  try {
    // 1. Decoded user info from token (req.user authMiddleware se aa raha hai)
    const userInfo = req.user;

    // 2. Fetch the MOST RECENT incident for the "Live Feed" card
    const latestIncident = await Incident.findOne().sort({ timestamp: -1 });

    // 3. (Optional) Analytics for FYP: Total incidents count
    const totalIncidents = await Incident.countDocuments();

    res.json({
      message: 'Secure Connection Established',
      user: {
        id: userInfo.id,
        name: userInfo.name || "Administrator", // Ensure name is sent for the UI avatar
      },
      // Frontend ko latest data yahan se milega
      stats: {
        total: totalIncidents,
        latest: latestIncident 
      }
    });

  } catch (error) {
    console.error("Dashboard Logic Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
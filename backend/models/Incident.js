const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  cameraId: { type: String, required: true },
  eventType: { type: String, required: true },
  confidence: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
  status: { type: String, default: "NEW" },
  videoPath: { type: String, default: "" }
});

module.exports = mongoose.model('Incident', incidentSchema);

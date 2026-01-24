// backend/ai/inference.js

const { predict } = require('./mock_model');

// This is what your video processor will call
function runInference(frames) {
    return predict(frames);
}

module.exports = { runInference };

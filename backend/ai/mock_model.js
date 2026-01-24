// backend/ai/mock_model.js

function predict(frames) {
    const events = ["Normal", "Violence"];
    const event = events[Math.floor(Math.random() * events.length)];
    const confidence = (Math.random() * 0.2 + 0.75).toFixed(2); // 0.75 - 0.95
    return { event, confidence };
}

module.exports = { predict };

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'IELTS', 'Business'], required: true },
    duration: { type: String, required: true },
    image: { type: String },
    curriculum: [String],
    isPopular: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', courseSchema);

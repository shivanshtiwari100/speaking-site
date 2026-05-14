const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    experience: { type: String, required: true },
    bio: { type: String },
    image: { type: String },
    rating: { type: Number, default: 4.5 },
    socialLinks: {
        linkedin: String,
        twitter: String
    }
});

module.exports = mongoose.model('Trainer', trainerSchema);

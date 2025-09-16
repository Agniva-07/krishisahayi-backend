const mongoose = require('mongoose');

const DiseaseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    affectedCrops: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }],
    symptoms: String,
    activeWeeks: [{ type: Number }], // Weeks when disease is common (1-54)
    yearWiseOutbreaks: [{ year: Number, week: Number, district: String }]
}, { timestamps: true });

module.exports = mongoose.model('Disease', DiseaseSchema);

const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sowingSeason: [{ type: String }], // e.g., ['Monsoon', 'Winter']
    harvestSeason: [{ type: String }],
    commonDiseases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Disease' }]
}, { timestamps: true });

module.exports = mongoose.model('Crop', CropSchema);

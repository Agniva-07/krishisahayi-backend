const mongoose = require('mongoose');

const WeeklyCalendarSchema = new mongoose.Schema({
    weekNumber: { type: Number, required: true },   // 1-54
    month: String,
    cropsToSow: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }],
    cropsToHarvest: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }],
    diseases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Disease' }]
}, { timestamps: true });

module.exports = mongoose.model('WeeklyCalendar', WeeklyCalendarSchema);

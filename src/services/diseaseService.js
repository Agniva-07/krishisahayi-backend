const Disease = require('../models/diseaseModel');
const WeeklyCalendar = require('../models/weeklyCalendarModel');

// Get diseases for a user's crops for a given week
async function getDiseaseAlerts(userCrops, weekNumber, district) {
    // Find all diseases for crops in active week, or district outbreaks
    const calendar = await WeeklyCalendar.findOne({ weekNumber }).populate('diseases');
    let relevantDiseases = [];

    if (calendar) {
        relevantDiseases = calendar.diseases.filter(disease =>
            disease.affectedCrops.some(cropId => userCrops.includes(cropId))
        );
    }

    // Add extra outbreaks reported by admin (yearWiseOutbreaks)
    const extra = await Disease.find({
        yearWiseOutbreaks: { $elemMatch: { week: weekNumber, district } }
    });

    // Combine and remove duplicates by disease _id
    const map = {};
    [...relevantDiseases, ...extra].forEach(d => map[d._id] = d);
    return Object.values(map);
}

module.exports = { getDiseaseAlerts };

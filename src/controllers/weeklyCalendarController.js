const WeeklyCalendar = require('../models/weeklyCalendarModel');

// Get all weeks
exports.getAllWeeks = async (req, res) => {
    try {
        const weeks = await WeeklyCalendar.find()
            .populate('cropsToSow cropsToHarvest diseases');
        res.status(200).json(weeks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching weekly calendars', error });
    }
};

// Get week by number
exports.getWeekByNumber = async (req, res) => {
    try {
        const week = await WeeklyCalendar.findOne({ weekNumber: req.params.weekNumber })
            .populate('cropsToSow cropsToHarvest diseases');
        if (!week) return res.status(404).json({ message: 'Week not found' });
        res.status(200).json(week);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching week', error });
    }
};

// Add new week
exports.createWeek = async (req, res) => {
    try {
        const week = await WeeklyCalendar.create(req.body);
        res.status(201).json(week);
    } catch (error) {
        res.status(400).json({ message: 'Error creating week', error });
    }
};

// Update week
exports.updateWeek = async (req, res) => {
    try {
        const week = await WeeklyCalendar.findOneAndUpdate(
            { weekNumber: req.params.weekNumber },
            req.body,
            { new: true, runValidators: true }
        );
        if (!week) return res.status(404).json({ message: 'Week not found' });
        res.status(200).json(week);
    } catch (error) {
        res.status(400).json({ message: 'Error updating week', error });
    }
};

// Delete week
exports.deleteWeek = async (req, res) => {
    try {
        const week = await WeeklyCalendar.findOneAndDelete({ weekNumber: req.params.weekNumber });
        if (!week) return res.status(404).json({ message: 'Week not found' });
        res.status(200).json({ message: 'Week deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting week', error });
    }
};

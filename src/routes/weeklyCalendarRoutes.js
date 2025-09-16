const express = require('express');
const router = express.Router();
const weeklyCalendarController = require('../controllers/weeklyCalendarController');

router.get('/', weeklyCalendarController.getAllWeeks);
router.get('/:weekNumber', weeklyCalendarController.getWeekByNumber);
router.post('/', weeklyCalendarController.createWeek);
router.put('/:weekNumber', weeklyCalendarController.updateWeek);
router.delete('/:weekNumber', weeklyCalendarController.deleteWeek);

module.exports = router;

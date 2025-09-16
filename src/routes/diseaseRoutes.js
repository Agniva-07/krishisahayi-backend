const express = require('express');
const router = express.Router();
const diseaseController = require('../controllers/diseaseController');

router.get('/', diseaseController.getAllDiseases);
router.get('/:id', diseaseController.getDiseaseById);
router.post('/', diseaseController.createDisease);
router.put('/:id', diseaseController.updateDisease);
router.delete('/:id', diseaseController.deleteDisease);

module.exports = router;

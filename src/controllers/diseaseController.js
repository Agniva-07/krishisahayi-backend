const Disease = require('../models/diseaseModel');

// Get all diseases
exports.getAllDiseases = async (req, res) => {
    try {
        const diseases = await Disease.find().populate('affectedCrops');
        res.status(200).json(diseases);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching diseases', error });
    }
};

// Get disease by ID
exports.getDiseaseById = async (req, res) => {
    try {
        const disease = await Disease.findById(req.params.id).populate('affectedCrops');
        if (!disease) return res.status(404).json({ message: 'Disease not found' });
        res.status(200).json(disease);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching disease', error });
    }
};

// Add new disease
exports.createDisease = async (req, res) => {
    try {
        const disease = await Disease.create(req.body);
        res.status(201).json(disease);
    } catch (error) {
        res.status(400).json({ message: 'Error creating disease', error });
    }
};

// Update disease
exports.updateDisease = async (req, res) => {
    try {
        const disease = await Disease.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!disease) return res.status(404).json({ message: 'Disease not found' });
        res.status(200).json(disease);
    } catch (error) {
        res.status(400).json({ message: 'Error updating disease', error });
    }
};

// Delete disease
exports.deleteDisease = async (req, res) => {
    try {
        const disease = await Disease.findByIdAndDelete(req.params.id);
        if (!disease) return res.status(404).json({ message: 'Disease not found' });
        res.status(200).json({ message: 'Disease deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting disease', error });
    }
};

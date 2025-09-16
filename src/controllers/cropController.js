const Crop = require('../models/cropModel');

// Get all crops
exports.getAllCrops = async (req, res) => {
    try {
        const crops = await Crop.find().populate('commonDiseases');
        res.status(200).json(crops);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching crops', error });
    }
};

// Get crop by ID
exports.getCropById = async (req, res) => {
    try {
        const crop = await Crop.findById(req.params.id).populate('commonDiseases');
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.status(200).json(crop);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching crop', error });
    }
};

// Add new crop
exports.createCrop = async (req, res) => {
    try {
        const crop = await Crop.create(req.body);
        res.status(201).json(crop);
    } catch (error) {
        res.status(400).json({ message: 'Error creating crop', error });
    }
};

// Update crop
exports.updateCrop = async (req, res) => {
    try {
        const crop = await Crop.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.status(200).json(crop);
    } catch (error) {
        res.status(400).json({ message: 'Error updating crop', error });
    }
};

// Delete crop
exports.deleteCrop = async (req, res) => {
    try {
        const crop = await Crop.findByIdAndDelete(req.params.id);
        if (!crop) return res.status(404).json({ message: 'Crop not found' });
        res.status(200).json({ message: 'Crop deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting crop', error });
    }
};

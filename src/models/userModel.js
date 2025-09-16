const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    district: { type: String, required: true },
    cropsGrown: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }],
    onboardingDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

const mongoose = require('mongoose');
const { mongoUri } = require('./config');

function connectDB() {
  mongoose.connect(mongoUri, {
    tlsAllowInvalidCertificates: true,  // Add this option to bypass
  })
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
}

module.exports = connectDB;

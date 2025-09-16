require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');
const { port } = require('./src/config/config');

// Connect to database
connectDB();

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

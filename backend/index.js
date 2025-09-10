const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');
const busPassRoutes = require('./routes/busPassRoutes');

dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/admin', adminRoutes);
app.use('/student', studentRoutes);
app.use('/buspass', busPassRoutes);

// MongoDB connection and start server after DB is connected
const mongoUri = process.env.MONGO_URI || process.env.URI;
if (!mongoUri) {
    console.error('MONGO_URI (or URI) is not set in environment');
    process.exit(1);
}

mongoose.connect(mongoUri)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('Failed to connect to MongoDB', err);
        process.exit(1);
    });

const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');
const busPassRoutes = require('./routes/busPassRoutes');
dotenv.config();
mongoose.connect(process.env.URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
app.use(bodyParser.json());
app.use('/admin', adminRoutes);
app.use('/student', studentRoutes);
app.use('/buspass', busPassRoutes);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

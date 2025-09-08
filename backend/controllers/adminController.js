const admin = require('../models/admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const adminRegister = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const adminEmail = await admin.findOne({ email });
        if (adminEmail) {
            return res.status(400).json({ message: 'Admin already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newAdmin = new admin({ username, email, password: hashedPassword });
        await newAdmin.save();
        res.status(201).json({ message: 'Admin registered successfully' });
        console.log('Admin registered!');
    } catch (error) {
        console.error('Error registering admin!', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const adminUser = await admin.findOne({ email });
        if (!adminUser || !(await bcrypt.compare(password, adminUser.password))) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET not set in environment variables');
            return res.status(500).json({ message: 'Server error' });
        }
        const token = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
        console.log(email,token);
    } catch (error) {
        console.error('Error logging in admin!', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { adminRegister, adminLogin };
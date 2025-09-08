const Student = require('../models/student');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    const { name, email, password, rollNo } = req.body;
    try {
        const exists = await Student.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Student already exists' });
        const hashed = await bcrypt.hash(password, 10);
        const student = new Student({ name, email, password: hashed, rollNo });
        await student.save();
        res.status(201).json({ message: 'Student registered' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const student = await Student.findOne({ email });
        if (!student || !(await bcrypt.compare(password, student.password)))
            return res.status(401).json({ message: 'Invalid credentials' });
        const token = jwt.sign({ id: student._id, email: student.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: "login successfully!", token });
        console.json({ message: "login successfully!" });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
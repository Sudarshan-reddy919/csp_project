const BusPass = require('../models/BusPass');

exports.registerBusPass = async (req, res) => {
    const { name, email, route, validTill, passType } = req.body; // Add passType
    try {
        const busPass = new BusPass({ name, email, route, validTill, passType }); // Add passType
        await busPass.save();
        res.status(201).json({ message: 'Bus pass registered' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getStudentBusPasses = async (req, res) => {
    try {
        const passes = await BusPass.find({ email: req.user.email });
        res.json(passes);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
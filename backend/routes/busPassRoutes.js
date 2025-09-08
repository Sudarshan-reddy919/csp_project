const express = require('express');
const router = express.Router();
const busPassController = require('../controllers/busPassController');

router.post('/register', busPassController.registerBusPass);
router.get('/my', busPassController.getStudentBusPasses);

module.exports = router;
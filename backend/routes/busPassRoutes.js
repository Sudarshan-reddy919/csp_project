const express = require('express');
const router = express.Router();
const busPassController = require('../controllers/busPassController');
const auth = require('../middleware/auth');

router.post('/register', busPassController.registerBusPass);
router.get('/my', auth, busPassController.getStudentBusPasses);
router.get('/types', busPassController.getPassTypes);
router.get('/routes', busPassController.getRoutes);
router.get('/available', busPassController.getAvailableBuses);

module.exports = router;
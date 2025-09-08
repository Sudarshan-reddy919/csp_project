const mongoose = require('mongoose');

const busPassSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  route: { type: String, required: true },
  validTill: { type: Date, required: true },
  passType: { type: String, required: true } // Add this line
});

module.exports = mongoose.model('BusPass',busPassSchema);
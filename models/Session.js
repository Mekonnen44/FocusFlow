const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  duration: { type: Number, required: true },
  distractions: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', SessionSchema);
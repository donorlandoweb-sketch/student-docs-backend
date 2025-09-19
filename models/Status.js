const mongoose = require('mongoose');

const statusSchema = new mongoose.Schema({
  nombre: { type: String, required: true }
});

module.exports = mongoose.model('Status', statusSchema);
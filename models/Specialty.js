const mongoose = require('mongoose');

const specialtySchema = new mongoose.Schema({
  nombre: { type: String, required: true }
});

module.exports = mongoose.model('Specialty', specialtySchema);
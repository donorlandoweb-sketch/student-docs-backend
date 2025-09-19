const mongoose = require('mongoose');

const documentTypeSchema = new mongoose.Schema({
  nombre: { type: String, required: true }
});

module.exports = mongoose.model('DocumentType', documentTypeSchema);
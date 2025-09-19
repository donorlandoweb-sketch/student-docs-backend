const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  cedula: Number,
  apellido: String,
  nombre: String,
  especialidad: String,
  tipoDocumento: String,
  estatus: String,
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
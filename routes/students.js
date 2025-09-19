const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Aquí van tus endpoints
router.get('/', (req, res) => {
  res.send('Ruta de estudiantes funcionando');
});

module.exports = router;

// Crear
router.post('/', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Leer todos
router.get('/', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Filtrar por cédula
router.get('/search', async (req, res) => {
  const { cedula } = req.query;
  const student = await Student.findOne({ cedula });
  res.json(student);
});

// Actualizar
router.put('/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
});

// Eliminar
router.delete('/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Estudiante eliminado' });
});

module.exports = router;
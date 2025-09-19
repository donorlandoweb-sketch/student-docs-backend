const express = require('express');
const router = express.Router();

const Specialty = require('../models/Specialty');
const DocumentType = require('../models/DocumentType');
const Status = require('../models/Status');

// Obtener todos los valores de configuración
router.get('/', async (req, res) => {
  const specialties = await Specialty.find();
  const documentTypes = await DocumentType.find();
  const statuses = await Status.find();
  res.json({ specialties, documentTypes, statuses });
});

// Crear nueva especialidad
router.post('/specialty', async (req, res) => {
  const specialty = new Specialty(req.body);
  await specialty.save();
  res.status(201).json(specialty);
});

// Crear nuevo tipo de documento
router.post('/document-type', async (req, res) => {
  const docType = new DocumentType(req.body);
  await docType.save();
  res.status(201).json(docType);
});

// Crear nuevo estatus
router.post('/status', async (req, res) => {
  const status = new Status(req.body);
  await status.save();
  res.status(201).json(status);
});

module.exports = router;
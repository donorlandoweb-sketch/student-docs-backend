const mongoose = require('mongoose');
require('dotenv').config();

// Conexión
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error de conexión:', err));

// Modelos simples
const Specialty = mongoose.model('Specialty', new mongoose.Schema({ name: String }));
const DocumentType = mongoose.model('DocumentType', new mongoose.Schema({ name: String }));
const Status = mongoose.model('Status', new mongoose.Schema({ name: String }));

// Datos iniciales
const specialties = [
  { name: 'Ingeniería de Sistemas' },
  { name: 'Medicina' },
  { name: 'Arquitectura' }
];

const documentTypes = [
  { name: 'Cédula' },
  { name: 'Pasaporte' },
  { name: 'Carnet Universitario' }
];

const statuses = [
  { name: 'Pendiente' },
  { name: 'Aprobado' },
  { name: 'Rechazado' }
];

// Poblar
async function seed() {
  await Specialty.insertMany(specialties);
  await DocumentType.insertMany(documentTypes);
  await Status.insertMany(statuses);
  console.log('✅ Datos iniciales insertados');
  mongoose.disconnect();
}

seed();
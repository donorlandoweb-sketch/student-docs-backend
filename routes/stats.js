const express = require('express');
const router = express.Router();

// Aquí van tus endpoints
router.get('/', (req, res) => {
  res.send('Ruta de estudiantes funcionando');
});

module.exports = router;
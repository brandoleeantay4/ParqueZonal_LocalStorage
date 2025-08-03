const express = require('express');
const uploadController = require('../controllers/uploadController');
const auth = require('../middleware/auth');
const upload = require('../services/uploadService'); // Importar el nuevo middleware de multer

const router = express.Router();

// La ruta ahora usa el middleware 'upload' directamente.
// 'auth' protege la ruta, y 'upload' procesa el archivo antes de pasar al controlador.
router.post('/', auth, upload, uploadController.uploadImage);

module.exports = router;
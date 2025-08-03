const multer = require('multer');
const path = require('path');

// Configuración de Multer para la Subida de Archivos Locales:
// Se define cómo Multer debe manejar los archivos entrantes.
// `diskStorage` permite un control detallado sobre cómo se guardan los archivos en el disco.
const storage = multer.diskStorage({
  // `destination` define la carpeta donde se guardarán los archivos.
  // Nos aseguramos de que la carpeta 'uploads' exista en el directorio raíz del backend.
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  // `filename` define cómo se nombrará el archivo.
  // Se utiliza la fecha actual (`Date.now()`) y la extensión original del archivo
  // para garantizar un nombre único y evitar colisiones.
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}${path.extname(file.originalname)}`);
  }
});

// `fileFilter` asegura que solo se acepten archivos de imagen.
// Se verifica el `mimetype` del archivo para asegurar que comience con 'image/'.
// Si no es una imagen, se rechaza la subida con un error.
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('¡Solo se permiten archivos de imagen!'), false);
  }
};

// Se crea la instancia de Multer con la configuración de almacenamiento,
// el filtro de archivos y un límite de tamaño de 5 MB.
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

// Middleware para ser usado en las rutas de Express.
// Utiliza `upload.single('image')` para procesar un único archivo
// con el nombre de campo 'image' del formulario.
module.exports = upload.single('image');
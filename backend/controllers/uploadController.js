const uploadController = {
  uploadImage: (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'No se ha subido ningún archivo.' });
    }
    // La ruta del archivo ahora es local. Devolvemos una ruta relativa
    // que el frontend pueda usar.
    const filePath = `/uploads/${req.file.filename}`;
    res.status(200).json({ filePath });
  },
};

module.exports = uploadController;
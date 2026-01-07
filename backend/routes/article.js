const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const articleController = require('../controllers/articleController');

// Route untuk tambah berita dengan upload file dan jurusan
router.post('/create', upload.single('gambar'), articleController.create);

// Route untuk mendapatkan semua berita (bisa filter jurusan jika diperlukan)
router.get('/all', articleController.getAllArticles);

// Route untuk mendapatkan berita berdasarkan id
router.get('/:id', articleController.getArticleById);

// Route untuk menghapus berita
router.delete('/delete/:id', articleController.deleteArticle);

// Route untuk mengupdate berita dan jurusan
router.put('/update/:id', upload.single('gambar'), articleController.updateArticle);

module.exports = router;
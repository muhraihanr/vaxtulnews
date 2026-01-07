const { Article } = require('../models');
const { Op } = require('sequelize');

exports.getAllArticles = async (req, res) => {
  try {
    const { userId, limit = 12, page = 1, search, jurusan } = req.query;
    let where = {};
    if (userId) where.userId = userId;

    if (jurusan) {
      where.jurusan = jurusan;
    }

    if (search) {
      where[Op.or] = [
        { judul: { [Op.like]: `%${search}%` } },
        { isi: { [Op.like]: `%${search}%` } }
      ];
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { rows, count } = await Article.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / limit);

    res.json({
      articles: rows,
      totalPages
    });
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
  }
};

exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: "Tidak ditemukan" });
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data", error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { judul, isi, kategori, tanggal, penulis, userId, jurusan } = req.body; // tambahkan jurusan
    // Tambahkan log untuk debugging
    console.log("Isi req.body:", req.body);
    console.log("Isi req.file:", req.file);

    // Validasi jika file tidak dikirim
    if (!req.file) {
      return res.status(400).json({ message: "Gambar harus diupload!" });
    }

    const gambar = req.file.filename;
    const article = await Article.create({
      judul,
      isi,
      gambar,
      kategori,
      jurusan, // simpan jurusan
      tanggal,
      penulis,
      userId,
      views: 0
    });
    res.status(201).json({ message: 'Berita berhasil ditambahkan', article });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambah berita', error: err.message });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Article.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    }
    res.json({ message: "Berita berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: "Gagal menghapus berita", error: err.message });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const { judul, isi, kategori, tanggal, penulis, jurusan } = req.body; // tambahkan jurusan
    let updateData = { judul, isi, kategori, tanggal, penulis, jurusan }; // tambahkan jurusan
    if (req.file) {
      updateData.gambar = req.file.filename;
    }
    const [updated] = await Article.update(
      updateData,
      { where: { id: req.params.id } }
    );
    if (!updated) return res.status(404).json({ message: "Berita tidak ditemukan" });
    res.json({ message: "Berita berhasil diupdate" });
  } catch (err) {
    res.status(500).json({ message: "Gagal update berita", error: err.message });
  }
};


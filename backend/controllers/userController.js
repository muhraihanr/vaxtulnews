const User = require('../legacyModels/userModel');
const bcrypt = require('bcryptjs');

exports.register = (req, res) => {
  const { username, password, role } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);
  User.create({ username, password: hashedPassword, role }, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'User berhasil didaftarkan', id: result.insertId });
  });
};

exports.getAllUsers = (req, res) => {
  const { role } = req.query;
  User.getAll(role, (err, users) => {
    if (err) return res.status(500).json({ error: err });
    res.json(users);
  });
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;
  User.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json({ message: "User berhasil dihapus" });
  });
};

const db = require('../config/db');

const User = {
  getAll: (role, callback) => {
    let sql = 'SELECT * FROM users';
    let params = [];
    if (role) {
      sql += ' WHERE role = ?';
      params.push(role);
    }
    db.query(sql, params, callback);
  },

  create: (data, callback) => {
    db.query('INSERT INTO users SET ?', data, callback);
  },

  findByUsername: (username, callback) => {
    db.query('SELECT * FROM users WHERE username = ?', [username], callback);
  },

  // Tambahkan method ini untuk hapus user
  delete: (id, callback) => {
    db.query('DELETE FROM users WHERE id = ?', [id], callback);
  },
};

module.exports = User;

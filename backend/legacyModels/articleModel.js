const db = require('../config/db');

const Article = {
  getAll: (callback) => {
    db.query('SELECT * FROM articles', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM articles WHERE id = ?', [id], callback);
  },

  create: (data, callback) => {
    db.query('INSERT INTO articles SET ?', data, callback);
  },
};

module.exports = Article;
'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Article extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Article.init({
    judul: { type: DataTypes.STRING, allowNull: false },
    isi: { type: DataTypes.TEXT, allowNull: false },
    gambar: { type: DataTypes.STRING, allowNull: true },
    kategori: { type: DataTypes.STRING, allowNull: false },
    jurusan: { type: DataTypes.STRING, allowNull: true }, // tambahkan jurusan
    tanggal: { type: DataTypes.DATEONLY, allowNull: false },
    penulis: { type: DataTypes.STRING, allowNull: false },
    views: { type: DataTypes.INTEGER, defaultValue: 0 },
    userId: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    sequelize,
    modelName: 'Article',
  });
  return Article;
};
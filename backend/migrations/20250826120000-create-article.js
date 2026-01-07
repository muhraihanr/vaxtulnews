// contoh migration: c:\portal_berita\backend\migrations\xxxx-create-article.js
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Articles', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      judul: {
        type: Sequelize.STRING,
        allowNull: false
      },
      isi: { // ubah dari deskripsi ke isi
        type: Sequelize.TEXT,
        allowNull: false
      },
      gambar: { // ubah dari file ke gambar
        type: Sequelize.STRING,
        allowNull: true
      },
      kategori: {
        type: Sequelize.STRING,
        allowNull: false
      },
      tanggal: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      penulis: {
        type: Sequelize.STRING,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Articles');
  }
};

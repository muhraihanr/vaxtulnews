module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Articles', 'jurusan', {
      type: Sequelize.STRING,
      allowNull: true,
      after: 'kategori' // untuk MySQL, letakkan setelah kategori
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('Articles', 'jurusan');
  }
};
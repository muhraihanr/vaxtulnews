// backend/migrations/20250930120000-add-userId-to-articles.js
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn('Articles', 'userId', {
            type: Sequelize.INTEGER,
            allowNull: false,
        });
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn('Articles', 'userId');
    }
};
const { Sequelize } = require('sequelize');

const DIALECT = process.env.DB_DIALECT || 'sqlite';
const STORAGE = process.env.DB_STORAGE || './crm_db.sqlite';

const sequelize = new Sequelize({
	dialect: DIALECT,
	storage: DIALECT === 'sqlite' ? STORAGE : undefined,
});

module.exports = sequelize;



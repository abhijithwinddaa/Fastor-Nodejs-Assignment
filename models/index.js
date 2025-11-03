const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Employee = require('./employee')(sequelize, DataTypes);
const Enquiry = require('./enquiry')(sequelize, DataTypes);

Employee.hasMany(Enquiry, { foreignKey: 'counselorId' });
Enquiry.belongsTo(Employee, { foreignKey: 'counselorId' });

module.exports = {
	sequelize,
	Employee,
	Enquiry,
};



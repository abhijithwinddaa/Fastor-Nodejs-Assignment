module.exports = (sequelize, DataTypes) => {
	const Enquiry = sequelize.define('Enquiry', {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: {
				isEmail: true,
			},
		},
		courseInterest: {
			type: DataTypes.STRING,
			allowNull: false,
			field: 'course_interest',
		},
		claimed: {
			type: DataTypes.BOOLEAN,
			defaultValue: false,
		},
		counselorId: {
			type: DataTypes.INTEGER,
			allowNull: true,
			field: 'counselor_id',
		},
	}, {
		tableName: 'enquiries',
		underscored: true,
	});

	return Enquiry;
};



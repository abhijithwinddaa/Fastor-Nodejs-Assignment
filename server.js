const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const { sequelize } = require('./models');
const employeeRoutes = require('./routes/employeeRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
	console.error('Missing JWT_SECRET. Create a .env file in project root with JWT_SECRET=your_secret');
	process.exit(1);
}

app.use(express.json());

app.get('/', (req, res) => {
	res.send('CRM API is running.');
});

app.use('/api/employees', employeeRoutes);
app.use('/api/enquiries', enquiryRoutes);

async function start() {
	try {
		await sequelize.sync();
		app.listen(PORT, () => {
			console.log(`Server listening on port ${PORT}`);
		});
	} catch (err) {
		console.error('Failed to start server:', err);
		process.exit(1);
	}
}

start();



const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Employee } = require('../models');

async function register(req, res) {
	try {
		const { email, password, name } = req.body;
		if (!email || !password || !name) {
			return res.status(400).json({ message: 'name, email and password are required' });
		}
		const existing = await Employee.findOne({ where: { email } });
		if (existing) {
			return res.status(409).json({ message: 'Email already registered' });
		}
		const hashed = await bcrypt.hash(password, 10);
		const employee = await Employee.create({ email, password: hashed, name });
		return res.status(201).json({ id: employee.id, email: employee.email, name: employee.name });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

async function login(req, res) {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ message: 'email and password are required' });
		}
		const employee = await Employee.findOne({ where: { email } });
		if (!employee) {
			return res.status(401).json({ message: 'Invalid credentials' });
		}
		const match = await bcrypt.compare(password, employee.password);
		if (!match) {
			return res.status(401).json({ message: 'Invalid credentials' });
		}
		const token = jwt.sign({ id: employee.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
		return res.status(200).json({ message: 'Login successful', token });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

module.exports = { register, login };



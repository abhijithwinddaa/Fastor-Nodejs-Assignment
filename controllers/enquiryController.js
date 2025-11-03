const { Enquiry } = require('../models');

async function submitPublicEnquiry(req, res) {
	try {
		const { name, email, courseInterest } = req.body;
		if (!name || !email || !courseInterest) {
			return res.status(400).json({ message: 'name, email and courseInterest are required' });
		}
		const enquiry = await Enquiry.create({ name, email, courseInterest, claimed: false, counselorId: null });
		return res.status(201).json({ message: 'Enquiry submitted', id: enquiry.id });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

async function getPublicEnquiries(req, res) {
	try {
		const enquiries = await Enquiry.findAll({ where: { claimed: false } });
		return res.status(200).json(enquiries);
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

async function getPrivateEnquiries(req, res) {
	try {
		const counselorId = req.user;
		const enquiries = await Enquiry.findAll({ where: { counselorId } });
		return res.status(200).json(enquiries);
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

async function claimLead(req, res) {
	try {
		const { id } = req.params;
		const counselorId = req.user;
		const enquiry = await Enquiry.findByPk(id);
		if (!enquiry) {
			return res.status(404).json({ message: 'Enquiry not found' });
		}
		if (enquiry.claimed === true) {
			return res.status(409).json({ message: 'This lead has already been claimed.' });
		}
		enquiry.claimed = true;
		enquiry.counselorId = counselorId;
		await enquiry.save();
		return res.status(200).json({ message: 'Lead claimed successfully', enquiry });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
}

module.exports = { submitPublicEnquiry, getPublicEnquiries, getPrivateEnquiries, claimLead };



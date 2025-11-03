const express = require('express');
const protect = require('../middlewares/auth');
const { submitPublicEnquiry, getPublicEnquiries, getPrivateEnquiries, claimLead } = require('../controllers/enquiryController');

const router = express.Router();

// Public submission (no auth)
router.post('/public', submitPublicEnquiry);

// Protected routes
router.get('/public', protect, getPublicEnquiries);
router.get('/private', protect, getPrivateEnquiries);
router.patch('/:id/claim', protect, claimLead);

module.exports = router;



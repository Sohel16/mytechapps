const express = require('express');
const { submitFeedback, submitGuestFeedback, getAllFeedback } = require('../controllers/feedbackController');
const verifyToken = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, submitFeedback);
router.post('/guest', submitGuestFeedback);
router.get('/', getAllFeedback);

module.exports = router;

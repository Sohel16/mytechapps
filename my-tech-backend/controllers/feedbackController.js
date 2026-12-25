const pool = require('../config/database');

const submitFeedback = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.userId;

    if (!message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const result = await pool.query(
      'INSERT INTO feedback (user_id, message) VALUES ($1, $2) RETURNING id, user_id, message, created_at',
      [userId, message]
    );

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      feedback: result.rows[0],
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const submitGuestFeedback = async (req, res) => {
  try {
    const { email, message } = req.body;

    if (!email || !message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Email and message are required' });
    }

    const result = await pool.query(
      'INSERT INTO feedback (email, message) VALUES ($1, $2) RETURNING id, email, message, created_at',
      [email, message]
    );

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      feedback: result.rows[0],
    });
  } catch (error) {
    console.error('Submit guest feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAllFeedback = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT f.id, f.user_id, f.message, f.email, f.created_at, u.name, u.email as user_email
      FROM feedback f
      LEFT JOIN users u ON f.user_id = u.id
      ORDER BY f.created_at DESC
    `);

    res.json({
      success: true,
      feedback: result.rows,
    });
  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { submitFeedback, submitGuestFeedback, getAllFeedback };

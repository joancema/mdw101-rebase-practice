// API Routes
const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    // TODO: Implement registration
    res.json({ success: true });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // TODO: Implement login
    res.json({ success: true });
});

module.exports = router;

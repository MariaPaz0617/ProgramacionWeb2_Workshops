const express = require('express');
const router = express.Router();
const Professor = require('./models/professor');

// POST
router.post('/', async (req, res) => {
    try {
        const professor = new Professor(req.body);
        const saved = await professor.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET
router.get('/', async (req, res) => {
    try {
        const data = await Professor.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
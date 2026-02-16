const express = require('express');
const router = express.Router();
const Course = require('./models/course');

// POST
router.post('/', async (req, res) => {
    try {
        const course = new Course(req.body);
        const saved = await course.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET
router.get('/', async (req, res) => {
    try {
        const data = await Course.find().populate('id_professor');
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
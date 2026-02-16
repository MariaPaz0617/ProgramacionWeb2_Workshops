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

// PUT
router.put('/:id', async (req, res) => {
    try {
        const updated = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updated)
            return res.status(404).json({ message: 'Not found' });

        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Course.findByIdAndDelete(req.params.id);

        if (!deleted)
            return res.status(404).json({ message: 'Not found' });

        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
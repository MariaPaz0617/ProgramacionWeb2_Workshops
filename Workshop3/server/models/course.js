const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: {
        required: true,
        type: String
    },
    code: {
        required: true,
        type: String
    },
    description: {
        required: true,
        type: String
    },
    id_professor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Professor',
        required: true
    }
});

module.exports = mongoose.model('Course', courseSchema);

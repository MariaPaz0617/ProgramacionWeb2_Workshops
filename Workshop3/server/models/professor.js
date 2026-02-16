const mongoose = require('mongoose');

const professorSchema  = new mongoose.Schema({
    name: {
        required: true,
        type: String
    },
    firstname: {
        required: true,
        type: String
    },
    lastname: {
        required: true,
        type: String
    },
    id_professor: {
        required: true,
        type: Number
    },
    age: {
        required: true,
        type: Number
    }
})

module.exports = mongoose.model('Professor', professorSchema )
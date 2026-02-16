const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
require('dotenv').config();

const courseRoutes = require('./models/course');
const professorRoutes = require('./models/professor');

mongoose.connect(process.env.DATABASE_URL);
const database = mongoose.connection;


database.on('error', (error) => {
    console.log(error)
});

database.once('connected', () => {
    console.log('Database Connected');
});

const app = express();

app.use(express.json());
app.use(cors());

app.use('/course', courseRoutes);
app.use('/professor', professorRoutes);

app.listen(3001, () =>
    console.log(`UTN API service listening on port 3001!`)
);

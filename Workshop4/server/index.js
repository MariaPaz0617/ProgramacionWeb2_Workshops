const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');
const bodyParser = require("body-parser");
const { authenticateToken, generateToken } = require('./controllers/auth');
require('dotenv').config();

mongoose.connect(process.env.DATABASE_URL);

const app = express();

app.use(express.json());
app.use(bodyParser.json());

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));

// Auth
app.post('/auth/token', generateToken);

// Protected routes
//app.use('/api', authenticateToken, require('./routes/courses'));
//app.use('/api', authenticateToken, require('./routes/teachers'));

app.listen(3001, () =>
    console.log(`UTN API service listening on port 3001!`)
);
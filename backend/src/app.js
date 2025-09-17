const express = require('express');
const aiRoutes = require('./ai.routes'); // same folder as app.js
const app = express();

app.use(express.json());
app.get('/', (req, res) => res.send('hello'));

app.use('/ai', aiRoutes);

module.exports = app;

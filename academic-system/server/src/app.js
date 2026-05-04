const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors({ 
  origin: function(origin, callback) {
    callback(null, true);
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const apiRoutes = require('./routes');

// Serve static public folder for study materials
app.use('/public', express.static(path.join(__dirname, '../../uploads')));

app.use('/api', apiRoutes);

module.exports = app;

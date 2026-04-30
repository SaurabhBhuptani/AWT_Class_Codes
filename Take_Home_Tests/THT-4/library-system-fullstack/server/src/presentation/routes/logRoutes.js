const express = require('express');
const { clientLog } = require('../controllers/logController');

const logRoutes = express.Router();
logRoutes.post('/client', clientLog);

module.exports = { logRoutes };

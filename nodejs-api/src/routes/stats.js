const express = require('express');
const StatsController = require('../controllers/StatsController');

const router = express.Router();

// Stats routes
router.get('/active-agents', StatsController.getActiveAgents);

module.exports = router;
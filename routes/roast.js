const express = require('express');
const router = express.Router();
const roastController = require('../controllers/roastController');

router.post('/generate', roastController.generateRoast);

module.exports = router;

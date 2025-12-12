const express = require('express');
const router = express.Router();
const spotifyController = require('../controllers/spotifyController');

router.get('/user-data', spotifyController.getUserData);

module.exports = router;
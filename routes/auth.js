require('dotenv').config();

const express = require('express');
const router = express.Router();
const querystring = require('querystring');
const authController = require('../controllers/authController');

const clientId = process.env.SPOTIFY_CLIENT_ID;
const redirectUri = process.env.REDIRECT_URI;

router.get('/login', (req, res) => {
    const scope = [
        'user-read-private',
        'user-read-email',
        'user-top-read'
    ].join(' ');

    const params = querystring.stringify({
        response_type: 'code',
        client_id: clientId,
        scope: scope,
        redirect_uri: redirectUri
    })

    res.redirect(`https://accounts.spotify.com/authorize?${params}`)
});

router.get('/callback', authController.callback);

module.exports = router;
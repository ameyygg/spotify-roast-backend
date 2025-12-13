require('dotenv').config();

const axios = require('axios');
const { UserModel } = require('../models/userModel');

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
const redirectUri = process.env.REDIRECT_URI;

const getAccessToken = async (code) => {
    const body = new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: redirectUri
    }).toString();

    const authHeader = `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`;

    const res = await axios.post('https://accounts.spotify.com/api/token', body, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: authHeader
        }
    })

    return res.data;
}

const getSpotifyProfile = async (accessToken) => {
  const res = await axios.get('https://api.spotify.com/v1/me', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  return res.data;
}

const callback = async (req, res) => {
    const code = req.query.code;

    if(!code){
        return res.status(400).json({
            error: 'Missing code'
        })
    }

    try {
        const tokenData = await getAccessToken(code);
        const accessToken = tokenData.access_token;
        const refreshToken = tokenData.refresh_token || null;

        const profile = await getSpotifyProfile(accessToken);

        const filter = { spotifyId: profile.id };
        const update = {
            spotifyId: profile.id,
            displayName: profile.display_name || profile.id,
            email: profile.email || null,
            refreshToken: refreshToken,
            updatedAt: new Date()
        }

        const options = { upsert: true, new: true, setDefaultOnInserts: true };

        const user = await UserModel.findOneAndUpdate(filter, update, options);

        return res.redirect(`https://spotify-roast-frontend.vercel.app/roast?userId=${user._id}`);

    } catch (error) {
        const message = error.response && error.response.data ? error.response.data : error.message;
        return res.status(500).json({ error: 'Auth failed', details: message });
    }
}

module.exports = { callback };

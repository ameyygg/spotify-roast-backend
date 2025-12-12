const { UserModel } = require('../models/userModel');
const spotifyService = require('../services/spotifyService');

const getUserData = async (req, res) => {
    try {
        const userId = req.query.userId;
        if(!userId){
            return res.status(400).json({
                error: 'userId query parameter required'
            })
        }

        const user = await UserModel.findById(userId);

        if(!user){
            return res.status(400).json({
                error: 'User not found'
            })
        }
        if(!user.refreshToken){
            return res.status(400).json({
                error: 'No refresh token stored for the user'
            })
        }

        const summary = await spotifyService.getUserDataSummary(user.refreshToken);
        return res.json({
            success: true,
            summary
        })
    } catch (error) {
        const details = error.response && error.response.data ? error.response.data : error.message;
        return res.status(500).json({ error: 'Failed to fetch user data', details });
    }
}

module.exports = { getUserData };
const roastService = require('../services/roastService');

const generateRoast = async (req, res) => {
    try {
        const { summary, tone } = req.body;
        if(!summary || typeof summary !== 'object'){
            return res.status(400).json({
                error: 'summary (Spotify data) is required in the body'
            })
        }

        const roastText = await roastService.createRoast(summary, tone || 'brutal');
        return res.json({
            success: true,
            roast: roastText
        })
    } catch (error) {
        const details = error.response && error.response.data ? error.response.data : error.message;
        return res.status(500).json({ error: 'Roast generation failed', details });
    }
}

module.exports = { generateRoast }
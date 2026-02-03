const URL = require('../models/url')

async function handleGetAnalytics(req, res){
    const shortID = req.params.shortID;
    const result = await URL.findOne({shortID});
    return res.json({totalClicks: result.visitHistory.length, analytics: result.visitHistory});
}

module.exports = {handleGetAnalytics}
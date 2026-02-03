const express = require('express');
const router = express.Router(); 
const {handleGenerateNewShortURL} = require('../controllers/url')
const {handleGetAnalytics} = require('../controllers/analytics')

router.post('/', handleGenerateNewShortURL);

router.get('/analytics/:shortID', handleGetAnalytics)

module.exports = router;
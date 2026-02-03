const express = require('express');
const router = express.Router();
const URL = require('../models/url');
const { handleRedirectURL } = require('../controllers/redirect');

router.get('/:shortID', handleRedirectURL);

module.exports = router;




const express = require('express');
const {generateIdea, getIdeas} = require('../controllers/ideaController');
const router = express.Router();

router.post('/generateIdea', generateIdea);
router.get('/getIdeas', getIdeas);

module.exports = router;
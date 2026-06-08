const router = require('express').Router();
const c = require('../controllers/githubController');
router.get('/:user', c.activity);
module.exports = router;

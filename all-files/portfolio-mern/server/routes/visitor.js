const router = require('express').Router();
const c = require('../controllers/visitorController');
router.get('/', c.hit);
module.exports = router;

const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/certController');

const rules = [
  body('title').trim().notEmpty().withMessage('Title required'),
  body('issuer').trim().notEmpty().withMessage('Issuer required'),
];

router.get('/', c.list);
router.post('/',   protect, adminOnly, rules, validate, c.create);
router.put('/:id', protect, adminOnly, rules, validate, c.update);
router.delete('/:id', protect, adminOnly, c.remove);

module.exports = router;

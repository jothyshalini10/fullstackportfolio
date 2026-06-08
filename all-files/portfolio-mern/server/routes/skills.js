const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/skillController');

const rules = [
  body('name').trim().notEmpty().withMessage('Name required'),
  body('level').optional().isInt({ min: 0, max: 100 }),
];

router.get('/', c.list);
router.post('/',   protect, adminOnly, rules, validate, c.create);
router.put('/:id', protect, adminOnly, rules, validate, c.update);
router.delete('/:id', protect, adminOnly, c.remove);

module.exports = router;

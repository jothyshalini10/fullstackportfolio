const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/contactController');

router.post('/',
  body('name').trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('message').trim().isLength({ min: 5 }).withMessage('Message too short'),
  validate,
  c.create
);
router.get('/',    protect, adminOnly, c.list);
router.patch('/:id/read', protect, adminOnly, c.markRead);
router.delete('/:id',     protect, adminOnly, c.remove);

module.exports = router;

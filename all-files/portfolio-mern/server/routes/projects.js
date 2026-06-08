const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/projectController');

const projectRules = [
  body('title').trim().notEmpty().withMessage('Title required'),
  body('description').trim().notEmpty().withMessage('Description required'),
  body('techStack').optional().isArray(),
  body('githubUrl').optional().isString(),
  body('liveUrl').optional().isString(),
];

router.get('/',    c.list);
router.get('/:id', c.get);
router.post('/',   protect, adminOnly, projectRules, validate, c.create);
router.put('/:id', protect, adminOnly, projectRules, validate, c.update);
router.delete('/:id', protect, adminOnly, c.remove);

module.exports = router;

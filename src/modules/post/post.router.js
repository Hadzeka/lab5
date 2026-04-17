const router = require('express').Router();
const controller = require('./post.controller');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/user', controller.getPostUser);
router.get('/:id/comments', controller.getPostComments);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
const router = require('express').Router();
const controller = require('./user.controller');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/posts', controller.getUserPosts);
router.get('/:id/comments', controller.getUserComments);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
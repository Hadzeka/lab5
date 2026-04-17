const router = require('express').Router();
const controller = require('./comment.controller');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/user', controller.getCommentUser);
router.get('/:id/post', controller.getCommentPost);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
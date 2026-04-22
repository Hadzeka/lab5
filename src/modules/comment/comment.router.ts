import { Router } from 'express';
import * as controller from './comment.controller';

const router = Router();
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/user', controller.getCommentUser);
router.get('/:id/post', controller.getCommentPost);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.deleteComment);

export default router;

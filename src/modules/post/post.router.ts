import { Router } from 'express';
import * as controller from './post.controller';

const router = Router();
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/user', controller.getPostUser);
router.get('/:id/comments', controller.getPostComments);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.deletePost);

export default router;

import { Router } from 'express';
import * as controller from './user.controller';

const router = Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/posts', controller.getUserPosts);
router.get('/:id/comments', controller.getUserComments);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.deleteUser);

export default router;

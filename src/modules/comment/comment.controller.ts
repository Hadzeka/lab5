import { Request, Response } from 'express';
import * as service from './comment.service';

export const getAll = (_req: Request, res: Response): void => {
  res.json(service.getAll());
};

export const getById = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid comment id' });
  }
  const comment = service.getById(id);
  if (!comment) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  return res.json(comment);
};

export const getCommentUser = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid comment id' });
  }
  const user = service.getCommentUser(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(user);
};

export const getCommentPost = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid comment id' });
  }
  const post = service.getCommentPost(id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  return res.json(post);
};

export const create = (req: Request, res: Response): Response => {
  const { content, userId, postId } = req.body;
  if (!content || !userId || !postId) {
    return res.status(400).json({ error: 'Content, userId and postId are required' });
  }
  try {
    const newComment = service.create({ content, userId, postId });
    return res.status(201).json(newComment);
  } catch (err) {
    const error = err as Error;
    return res.status(404).json({ error: error.message });
  }
};

export const update = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid comment id' });
  }
  const updated = service.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  return res.json(updated);
};

export const deleteComment = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid comment id' });
  }
  const deleted = service.deleteComment(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Comment not found' });
  }
  return res.status(204).send();
};
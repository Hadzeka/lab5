import { Request, Response } from 'express';
import * as service from './post.service';

export const getAll = (_req: Request, res: Response): void => {
  res.json(service.getAll());
};

export const getById = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid post id' });
  }
  const post = service.getById(id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  return res.json(post);
};

export const getPostUser = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid post id' });
  }
  const user = service.getPostUser(id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json(user);
};

export const getPostComments = (req: Request, res: Response): void => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    res.status(400).json({ error: 'Invalid post id' });
    return;
  }
  const comments = service.getPostComments(id);
  res.json(comments);
};

export const create = (req: Request, res: Response): Response => {
  const { title, content, userId } = req.body;
  if (!title || !content || !userId) {
    return res.status(400).json({ error: 'Title, content and userId are required' });
  }
  const newPost = service.create({ title, content, userId });
  return res.status(201).json(newPost);
};

export const update = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid post id' });
  }
  const updated = service.update(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Post not found' });
  return res.json(updated);
};

export const deletePost = async (req: Request, res: Response): Promise<Response> => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid post id' });
  }
  const deleted = await service.deletePost(id);
  if (!deleted) return res.status(404).json({ error: 'Post not found' });
  return res.status(204).send();
};
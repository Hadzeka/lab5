import { Request, Response } from 'express';
import * as userService from './user.service';

export const getAll = (_req: Request, res: Response): void => {
  const users = userService.getAll();
  res.status(200).json(users);
};

export const getById = (req: Request, res: Response): Response | void => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  const user = userService.getById(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.status(200).json(user);
};

export const getUserPosts = (req: Request, res: Response): Response | void => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  const user = userService.getById(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const posts = userService.getUserPosts(id);
  return res.status(200).json(posts);
};

export const getUserComments = (req: Request, res: Response): Response | void => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  const user = userService.getById(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const comments = userService.getUserComments(id);
  return res.status(200).json(comments);
};

export const create = (req: Request, res: Response): Response => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const newUser = userService.create({ name, email });
  return res.status(201).json(newUser);
};

export const update = (req: Request, res: Response): Response => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  const updated = userService.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.status(200).json(updated);
};

export const deleteUser = async (req: Request, res: Response): Promise<Response | void> => {
  const id = req.params['id'];
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  const deleted = await userService.deleteUser(id);
  if (!deleted) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.status(204).send();
};
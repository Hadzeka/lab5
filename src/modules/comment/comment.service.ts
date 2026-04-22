import * as repo from './comment.memory.repository';
import * as userRepo from '../user/user.memory.repository';
import * as postRepo from '../post/post.memory.repository';
import { IComment } from './comment.model';
import { IUser } from '../user/user.model';
import { IPost } from '../post/post.model';

export const getAll = (): IComment[] => repo.findAll();
export const getById = (id: string): IComment | undefined => repo.findById(id);
export const create = (data: Omit<IComment, 'id' | 'createdAt'>): IComment => {
  const user = userRepo.findById(data.userId);
  if (!user) throw new Error('User not found');
  const post = postRepo.findById(data.postId);
  if (!post) throw new Error('Post not found');
  return repo.create(data);
};
export const update = (id: string, data: Partial<Omit<IComment, 'id' | 'createdAt'>>): IComment | null =>
  repo.update(id, data);
export const deleteComment = (id: string): boolean => repo.deleteComment(id);

export const getCommentUser = (commentId: string): IUser | undefined => {
  const comment = repo.findById(commentId);
  if (!comment) return undefined;
  return userRepo.findById(comment.userId);
};
export const getCommentPost = (commentId: string): IPost | undefined => {
  const comment = repo.findById(commentId);
  if (!comment) return undefined;
  return postRepo.findById(comment.postId);
};
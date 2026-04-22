import * as repo from './post.memory.repository';
import * as commentRepo from '../comment/comment.memory.repository';
import { IPost } from './post.model';
import { IUser } from '../user/user.model';
import * as userRepo from '../user/user.memory.repository';

export const getAll = (): IPost[] => repo.findAll();
export const getById = (id: string): IPost | undefined => repo.findById(id);
export const create = (data: Omit<IPost, 'id' | 'createdAt'>): IPost => repo.create(data);
export const update = (id: string, data: Partial<Omit<IPost, 'id' | 'createdAt'>>): IPost | null =>
  repo.update(id, data);

export const deletePost = async (id: string): Promise<boolean> => {
  const comments = commentRepo.findByPostId(id);
  for (const comment of comments) {
    commentRepo.deleteComment(comment.id);
  }
  return repo.deletePost(id);
};

export const getPostUser = (postId: string): IUser | undefined => {
  const post = repo.findById(postId);
  if (!post) return undefined;
  return userRepo.findById(post.userId);
};

export const getPostComments = (postId: string) => commentRepo.findByPostId(postId);
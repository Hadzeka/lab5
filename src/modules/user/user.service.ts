import * as userRepo from './user.memory.repository';
import * as postRepo from '../post/post.memory.repository';
import * as commentRepo from '../comment/comment.memory.repository';
import { IUser } from './user.model';

export const getAll = (): IUser[] => userRepo.findAll();

export const getById = (id: string): IUser | undefined => userRepo.findById(id);

export const create = (data: Omit<IUser, 'id' | 'createdAt'>): IUser => userRepo.create(data);

export const update = (id: string, data: Partial<Omit<IUser, 'id' | 'createdAt'>>): IUser | null =>
  userRepo.update(id, data);

export const deleteUser = async (id: string): Promise<boolean> => {
  const userPosts = postRepo.findByUserId(id);
  for (const post of userPosts) {
    const postComments = commentRepo.findByPostId(post.id);
    for (const comment of postComments) {
      commentRepo.deleteComment(comment.id);
    }
    postRepo.deletePost(post.id);
  }
  const userComments = commentRepo.findByUserId(id);
  for (const comment of userComments) {
    commentRepo.deleteComment(comment.id);
  }
  return userRepo.deleteUser(id);
};

export const getUserPosts = (userId: string) => postRepo.findByUserId(userId);
export const getUserComments = (userId: string) => commentRepo.findByUserId(userId);
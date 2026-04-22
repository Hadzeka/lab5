import { IPost } from './post.model';

const posts: IPost[] = [];

export const findAll = (): IPost[] => [...posts];

export const findById = (id: string): IPost | undefined => posts.find(p => p.id === id);

export const findByUserId = (userId: string): IPost[] => posts.filter(p => p.userId === userId);

export const create = (data: Omit<IPost, 'id' | 'createdAt'>): IPost => {
  const newPost: IPost = {
    id: Date.now().toString(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  posts.push(newPost);
  return newPost;
};

export const update = (id: string, data: Partial<Omit<IPost, 'id' | 'createdAt'>>): IPost | null => {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return null;
  const existing = posts[index];
  if (!existing) return null;
  const updated: IPost = {
    id: existing.id,
    title: data.title !== undefined ? data.title : existing.title,
    content: data.content !== undefined ? data.content : existing.content,
    userId: existing.userId,
    createdAt: existing.createdAt,
  };
  posts[index] = updated;
  return updated;
};

export const deletePost = (id: string): boolean => {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
};
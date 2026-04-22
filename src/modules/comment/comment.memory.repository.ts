import { IComment } from './comment.model';

const comments: IComment[] = [];

export const findAll = (): IComment[] => [...comments];

export const findById = (id: string): IComment | undefined => comments.find(c => c.id === id);

export const findByUserId = (userId: string): IComment[] => comments.filter(c => c.userId === userId);

export const findByPostId = (postId: string): IComment[] => comments.filter(c => c.postId === postId);

export const create = (data: Omit<IComment, 'id' | 'createdAt'>): IComment => {
  const newComment: IComment = {
    id: Date.now().toString(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  comments.push(newComment);
  return newComment;
};

export const update = (id: string, data: Partial<Omit<IComment, 'id' | 'createdAt'>>): IComment | null => {
  const index = comments.findIndex(c => c.id === id);
  if (index === -1) return null;
  const existing = comments[index];
  if (!existing) return null;
  const updated: IComment = {
    id: existing.id,
    content: data.content !== undefined ? data.content : existing.content,
    userId: existing.userId,
    postId: existing.postId,
    createdAt: existing.createdAt,
  };
  comments[index] = updated;
  return updated;
};

export const deleteComment = (id: string): boolean => {
  const index = comments.findIndex(c => c.id === id);
  if (index === -1) return false;
  comments.splice(index, 1);
  return true;
};
import { IUser } from './user.model';

const users: IUser[] = [];

export const findAll = (): IUser[] => [...users];

export const findById = (id: string): IUser | undefined => users.find(u => u.id === id);

export const create = (userData: Omit<IUser, 'id' | 'createdAt'>): IUser => {
  const newUser: IUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  return newUser;
};

export const update = (id: string, userData: Partial<Omit<IUser, 'id' | 'createdAt'>>): IUser | null => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  const existing = users[index];
  if (!existing) return null; // защита от undefined (хотя не должно случиться)
  const updated: IUser = {
    id: existing.id,
    name: userData.name !== undefined ? userData.name : existing.name,
    email: userData.email !== undefined ? userData.email : existing.email,
    createdAt: existing.createdAt,
  };
  users[index] = updated;
  return updated;
};

export const deleteUser = (id: string): boolean => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
};
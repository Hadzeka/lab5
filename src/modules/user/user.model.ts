export interface IUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export class User implements IUser {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public createdAt: string = new Date().toISOString()
  ) {}
}
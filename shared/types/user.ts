export interface IUser {
  _id?: string; 
  email: string;
  password?: string;
  timezone: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

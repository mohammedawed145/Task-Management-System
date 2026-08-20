export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  age?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  success: boolean;
  msg: string;
  user: User;
  token: string;
}

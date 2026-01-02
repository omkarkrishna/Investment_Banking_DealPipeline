export type User = {
  id: string;          //  THIS IS THE KEY
  username: string;
  email: string;
  role: 'ADMIN' | 'USER';
  active: boolean;
};

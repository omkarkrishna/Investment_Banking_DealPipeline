import axios from './axios';
import type { User } from '../types/User';

const userService = {
  getUsers: async (): Promise<User[]> => {
    const res = await axios.get('/api/admin/users');
    return res.data;
  },

  updateUserStatus: async (id: string, active: boolean) => {
    await axios.put(`/api/admin/users/${id}/status`, {
      active,
    });
  },

  createUser: async (data: any) => {
    await axios.post('/api/admin/users', data);
  },
};

export default userService;

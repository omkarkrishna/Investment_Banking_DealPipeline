import axiosInstance from './axios';

export const loginUser = async (username: string, password: string) => {
  const response = await axiosInstance.post('/api/auth/login', {
    username,
    password,
  });

  return response.data; // { token, role }
};

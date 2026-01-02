export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token');
};

export const getRole = (): string | null => {
  return localStorage.getItem('role');
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};

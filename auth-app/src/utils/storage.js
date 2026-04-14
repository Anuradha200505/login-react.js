const STORAGE_KEY = 'auth_users';

export const getStoredUsers = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Failed to save users:', error);
  }
};

export const findUserByEmail = (email) => {
  const users = getStoredUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const addUser = (userData) => {
  const users = getStoredUsers();
  users.push({ ...userData, createdAt: new Date().toISOString() });
  saveUsers(users);
  return users;
};

export const validateCredentials = (email, password) => {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return null;
  }
  return user;
};

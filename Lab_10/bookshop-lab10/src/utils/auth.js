const AUTH_KEY = "authUser";
const USERS_KEY = "users";

// ===== helpers =====
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// ===== auth =====
export const registerUser = (email, password) => {
  const users = getUsers();

  const exists = users.find((u) => u.email === email);
  if (exists) {
    throw new Error("User with this email already exists");
  }

  users.push({ email, password });
  saveUsers(users);

  localStorage.setItem(AUTH_KEY, email);
};

export const loginUser = (email, password) => {
  const users = getUsers();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  localStorage.setItem(AUTH_KEY, email);
};

export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const isAuthenticated = () => {
  return !!localStorage.getItem(AUTH_KEY);
};

export const getAuthUser = () => {
  return localStorage.getItem(AUTH_KEY);
};
import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("adminUser")) || null,
  token: localStorage.getItem("adminToken") || null,
  isAuthenticated: !!localStorage.getItem("adminToken"),
  login: (user, token) => {
    localStorage.setItem("adminUser", JSON.stringify(user));
    localStorage.setItem("adminToken", token);
    set({ user, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminToken");
    set({ user: null, token: null, isAuthenticated: false });
  },
}));

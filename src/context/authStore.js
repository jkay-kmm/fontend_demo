import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Đăng nhập
      login: (userData, token) => {
        set({
          user: userData,
          token: token,
          isAuthenticated: true
        });
      },

      // Đăng xuất
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
      },

      // Cập nhật thông tin user
      updateUser: (userData) => {
        set({ user: userData });
      }
    }),
    {
      name: 'auth-storage',
    }
  )
);

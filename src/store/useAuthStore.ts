import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserInfo {
  user_id: string;
  student_id: string;
  gender: string;
  grade: string;
  major: string;
  contact: string;
}

interface AuthState {
  auth_token: string | null;
  userInfo: UserInfo | null;
  activeCollegeId: string | null;
  activeMajorId: string | null;
  setToken: (token: string | null) => void;
  setUserInfo: (info: UserInfo | null) => void;
  setActiveCollegeId: (id: string | null) => void;
  setActiveMajorId: (id: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      auth_token: null,
      userInfo: null,
      activeCollegeId: null,
      activeMajorId: null,
      setToken: (token) => set({ auth_token: token }),
      setUserInfo: (info) => set({ userInfo: info }),
      setActiveCollegeId: (id) => set({ activeCollegeId: id }),
      setActiveMajorId: (id) => set({ activeMajorId: id }),
      logout: () =>
        set({ auth_token: null, userInfo: null, activeCollegeId: null, activeMajorId: null }),
    }),
    {
      name: 'wzy-auth-storage',
    }
  )
);

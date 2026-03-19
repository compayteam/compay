import { create } from 'zustand';

interface AuthState {
  accessToken: string | null;
  adminId: number | null;
  name: string | null;
  email: string | null;
  setAuth: (data: { accessToken: string; adminId: number; name: string; email: string }) => void;
  clearAuth: () => void;
}

/**
 * 프론트엔드 In-memory 인증 상태 관리 (Access Token 용)
 */
export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  adminId: null,
  name: null,
  email: null,
  
  setAuth: (data) => set({
    accessToken: data.accessToken,
    adminId: data.adminId,
    name: data.name,
    email: data.email,
  }),
  
  clearAuth: () => set({
    accessToken: null,
    adminId: null,
    name: null,
    email: null,
  }),
}));

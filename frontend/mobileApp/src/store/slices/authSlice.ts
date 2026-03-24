import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  isFirstLogin: boolean;
  accessToken: string | null;
  employeeId: string | null;
  loginId: string | null;
  tempPassword?: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isFirstLogin: false,
  accessToken: null,
  employeeId: null,
  loginId: null,
  tempPassword: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{
        accessToken: string;
        employeeId: string;
        isFirstLogin: boolean;
        loginId: string;
        tempPassword?: string;
      }>
    ) {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.employeeId = action.payload.employeeId;
      state.isFirstLogin = action.payload.isFirstLogin;
      state.loginId = action.payload.loginId;
      state.tempPassword = action.payload.tempPassword || null;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.isFirstLogin = false;
      state.accessToken = null;
      state.employeeId = null;
    },
    passwordChanged(state) {
      state.isFirstLogin = false;
      state.tempPassword = null; // 사용 완료 후 즉시 파기
    },
  },
});

export const { loginSuccess, logout, passwordChanged } = authSlice.actions;

export default authSlice.reducer;

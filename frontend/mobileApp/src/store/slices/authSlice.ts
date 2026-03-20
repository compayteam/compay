import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  isFirstLogin: boolean;
  accessToken: string | null;
  employeeId: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isFirstLogin: false,
  accessToken: null,
  employeeId: null,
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
      }>
    ) {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.employeeId = action.payload.employeeId;
      state.isFirstLogin = action.payload.isFirstLogin;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.isFirstLogin = false;
      state.accessToken = null;
      state.employeeId = null;
    },
    passwordChanged(state) {
      state.isFirstLogin = false;
    },
  },
});

export const { loginSuccess, logout, passwordChanged } = authSlice.actions;

export default authSlice.reducer;

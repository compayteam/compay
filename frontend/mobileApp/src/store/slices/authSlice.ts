import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  isFirstLogin: boolean;
  hasRegisteredCard: boolean;
  accessToken: string | null;
  employeeId: string | null;
  loginId: string | null;
  name: string | null;
  companyName: string | null;
  departmentName: string | null;
  tempPassword?: string | null;
  isBiometricEnabled: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isFirstLogin: false,
  hasRegisteredCard: false,
  accessToken: null,
  employeeId: null,
  loginId: null,
  name: null,
  companyName: null,
  departmentName: null,
  tempPassword: null,
  isBiometricEnabled: false,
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
        hasRegisteredCard: boolean;
        loginId: string;
        name: string;
        companyName: string;
        departmentName: string;
        tempPassword?: string;
      }>
    ) {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.employeeId = action.payload.employeeId;
      state.isFirstLogin = action.payload.isFirstLogin;
      state.hasRegisteredCard = action.payload.hasRegisteredCard;
      state.loginId = action.payload.loginId;
      state.name = action.payload.name;
      state.companyName = action.payload.companyName;
      state.departmentName = action.payload.departmentName;
      state.tempPassword = action.payload.tempPassword || null;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.isFirstLogin = false;
      state.hasRegisteredCard = false;
      state.accessToken = null;
      state.employeeId = null;
      state.name = null;
      state.companyName = null;
      state.departmentName = null;
    },
    passwordChanged(state) {
      state.isFirstLogin = false;
      state.tempPassword = null; // 사용 완료 후 즉시 파기
    },
    cardRegistered(state) {
      state.hasRegisteredCard = true;
    },
    setHasRegisteredCard(state, action: PayloadAction<boolean>) {
      state.hasRegisteredCard = action.payload;
    },
    setBiometricEnabled(state, action: PayloadAction<boolean>) {
      state.isBiometricEnabled = action.payload;
    },
  },
});

export const { loginSuccess, logout, passwordChanged, cardRegistered, setHasRegisteredCard, setBiometricEnabled } = authSlice.actions;

export default authSlice.reducer;

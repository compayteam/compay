import axios from 'axios';
import env from '../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';

const axiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 네이티브 빌드 전까지 AsyncStorage가 동작하지 않을 때를 위한 메모리 백업
export const TokenStore = {
  accessToken: null as string | null,
};

// 요청 인터셉터
axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      // 1. AsyncStorage에서 시도
      let token = await AsyncStorage.getItem('accessToken');
      
      // 2. AsyncStorage 실패 시 메모리 스토어에서 시도
      if (!token) {
        token = TokenStore.accessToken;
      }

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      // AsyncStorage가 없을 경우 메모리 스토어 토큰 사용
      if (TokenStore.accessToken) {
        config.headers.Authorization = `Bearer ${TokenStore.accessToken}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터
axiosInstance.interceptors.response.use(
  (response) => {
    // 정상 응답 그대로 반환
    return response;
  },
  (error) => {
    // 401 Unauthorized 등 전역 에러 처리
    return Promise.reject(error);
  }
);

export default axiosInstance;

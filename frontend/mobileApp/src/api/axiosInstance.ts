import axios from 'axios';
import env from '../config/env';

const axiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
axiosInstance.interceptors.request.use(
  (config) => {
    // TODO: JWT 토큰이 도입되면 여기서 스토리지(AsyncStorage 등)에서 토큰을 꺼내어 헤더에 삽입
    // 예: config.headers.Authorization = `Bearer ${token}`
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

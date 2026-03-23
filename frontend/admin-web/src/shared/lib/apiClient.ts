import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/auth-store';

/**
 * 프로젝트 전역에서 사용할 Axios 인스턴스입니다.
 * 인터셉터를 통해 매 API 요청 시 메모리에 있는 Access Token을 헤더에 자동 포함시키며,
 * 401(만료) 응답 시 자동으로 `/api/v1/admin/auth/refresh` API를 호출해 재발급 후 원래 요청을 재시도합니다.
 */
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  withCredentials: true, // 크로스 도메인일 경우 필수. 쿠키(refresh_token) 전송을 위함
});

// Access Token을 가져오는 헬퍼 함수
const getAccessToken = () => useAuthStore.getState().accessToken;

// Refresh Token 갱신을 전역적으로 관리 (여러 API 요청이 1초 내에 동시에 터질 경우 중복 재발급 방지)
let isRefreshing = false;
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: any) => void }[] = [];

const processQueue = (error: AxiosError | null, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

/**
 * 1. Request Interceptor
 * 요청 전, 메모리에 Access Token이 있다면 Authorization 헤더에 넣어줍니다.
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Next.js 내부 경로 (/api/v1/admin/...) 이거나 외부 API 모두 공통 적용
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * 2. Response Interceptor
 * 응답 중 401(Unauthorized) 에러 발생 시 RTR 플로우를 실행합니다.
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    
    // 만약 401에러이고, 이전에 재시도한 적이 없는 요청이라면
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      
      // 이미 갱신 중이라면 대기열에 추가
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token;
            return apiClient(originalRequest);
          })
          .catch(err => {
            return Promise.reject(err);
          });
      }

      // 최초 401 -> 갱신 시작
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // 서버의 refresh 엔드포인트 호출 (이때 브라우저의 httpOnly 쿠키 refresh_token이 자동으로 넘어감)
        const { data } = await axios.post('/api/v1/admin/auth/refresh', {}, {
          baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
          withCredentials: true 
        });

        // 성공적으로 새 토큰을 받았다면 메모리 상태 업데이트
        const newAccessToken = data.accessToken;
        
        useAuthStore.getState().setAuth({
          accessToken: newAccessToken,
          adminId: data.adminId,
          name: data.name,
          email: data.email,
        });

        // 갱신 완료를 대기열에 있는 다른 요청들에게 알림
        processQueue(null, newAccessToken);

        // 막혔던 원래 요청 헤더에 새 토큰을 덮어씌워서 재요청
        originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);

      } catch (refreshError) {
        // Refresh API마저 실패했다면 (RT가 만료되었거나 비정상 접근)
        processQueue(refreshError as AxiosError, null);
        
        // 상태 비우기 및 로그인 창으로 강제 이동
        useAuthStore.getState().clearAuth();
        if (typeof window !== 'undefined') {
          window.location.href = '/login?error=session_expired';
        }
        
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

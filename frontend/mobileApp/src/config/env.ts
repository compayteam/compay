import { Platform } from 'react-native';
import { API_BASE_URL } from '@env';

const ENV = {
  dev: { // 개발용
    API_BASE_URL: API_BASE_URL || (Platform.OS === 'android' ? 'http://10.0.2.2:8080/api/v2' : 'http://localhost:8080/api/v2'),
  },
  prod: { // 배포용
    API_BASE_URL: API_BASE_URL || 'https://j14b108.p.ssafy.io/api/v2',
  }
};

const getEnvVars = () => {
  // __DEV__는 React Native에서 개발 모드일 때 자동으로 true가 되는 전역 변수
  if (__DEV__) {
    return ENV.dev;
  }
  return ENV.prod;
};

export default getEnvVars();

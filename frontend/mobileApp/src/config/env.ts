import { Platform } from 'react-native';

const ENV = {
  dev: { // 개발용
    // 안드로이드 에뮬레이터에서는 10.0.2.2가 호스트 머신의 localhost를 가리킴
    API_BASE_URL: Platform.OS === 'android' ? 'http://10.0.2.2:8080/api/v2' : 'http://localhost:8080/api/v2',
  },
  prod: { // 배포용
    // 실제 EC2 배포된 백엔드 서버 주소
    API_BASE_URL: 'https://j14b108.p.ssafy.io/api/v2', // TODO: 실제 EC2 도메인 또는 IP로 변경 필요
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

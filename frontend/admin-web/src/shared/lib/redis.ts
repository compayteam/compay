import Redis from 'ioredis';

const redisOptions = {
  host: process.env.REDIS_HOST || '127.0.0.1', 
  port: parseInt(process.env.REDIS_PORT || '16379', 10),       
  password: process.env.REDIS_PASSWORD,
  // 연결 실패 시 즉시 에러를 던지도록 설정 (큐에 쌓지 않음) -> API 응답이 지연되는 것 방지
  enableOfflineQueue: false, 
  connectTimeout: 5000, // 5초 타임아웃
};

declare global {
  // eslint-disable-next-line no-var
  var _redis: Redis | undefined;
}

export const redis =
  globalThis._redis || new Redis(redisOptions);

// 에러 이벤트 핸들러 추가하여 Unhandled error event 방지
redis.on('error', (err) => {
  console.error('[ioredis] Error event:', err.message);
});

if (process.env.NODE_ENV !== 'production') {
  globalThis._redis = redis;
}

export default redis;
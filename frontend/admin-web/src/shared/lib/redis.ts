import Redis from 'ioredis';

const globalForRedis = global as unknown as { redis: Redis };

const redisOptions = {
  host: process.env.REDIS_HOST || '127.0.0.1', 
  port: parseInt(process.env.REDIS_PORT || '16379', 10),       
  password: process.env.REDIS_PASSWORD,
};

export const redis =
  globalForRedis.redis || new Redis(redisOptions);

if (process.env.NODE_ENV !== 'production') globalForRedis.redis = redis;

export default redis;
import { Pool, PoolConfig, QueryResultRow } from 'pg';

/**
 * DB 연결 설정 (환경 변수 기반)
 */
const poolConfig: PoolConfig = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_HOST?.includes('rds.amazonaws.com') 
    ? { rejectUnauthorized: false } 
    : (process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false),
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
};

let pool: Pool;

/**
 * 데이터베이스 커넥션 풀을 반환합니다.
 */
export const getPool = (): Pool => {
  if (!pool) {
    pool = new Pool(poolConfig);
    
    pool.on('error', (err) => {
      console.error('Unexpected error on idle client', err);
      process.exit(-1);
    });
  }
  return pool;
};

/**
 * 쿼리 실행 헬퍼 함수
 * @param text SQL 쿼리문
 * @param params 쿼리 파라미터
 */
export const query = async <T extends QueryResultRow>(text: string, params?: any[]) => {
  const start = Date.now();
  const res = await getPool().query<T>(text, params);
  const duration = Date.now() - start;
  
  if (process.env.NODE_ENV !== 'production') {
    console.log('executed query', { text, duration, rows: res.rowCount });
  }
  
  return res;
};

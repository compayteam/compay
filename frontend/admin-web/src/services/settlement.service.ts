import { query } from '@/shared/lib/db';

export interface SettlementRun {
  id: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED';
  startedAt: string;
  finishedAt: string | null;
  processedCount: number;
  targetDate: string | null;
  jobMetadata: any | null;
  errorMessage: string | null;
}

export interface SettlementRunListResult {
  content: SettlementRun[];
  totalElements: number;
}

/**
 * 정산 배치 실행 이력을 조회하는 서비스 함수
 */
export async function getSettlementRuns(page: number = 0, size: number = 20): Promise<SettlementRunListResult> {
  const offset = page * size;

  try {
    // 1. 전체 개수 조회
    const countSql = `
      SELECT COUNT(*) 
      FROM cron_job_runs cjr
      JOIN cron_jobs cj ON cjr.job_id = cj.id
      WHERE cj.job_name = 'settle_confirmed_transactions'
    `;
    const countRes = await query<{ count: string }>(countSql);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 2. 데이터 조회
    const sql = `
      SELECT 
        cjr.id::text,
        cjr.status::text as status,
        cjr.started_at as "startedAt",
        cjr.finished_at as "finishedAt",
        cjr.processed_count as "processedCount",
        cjr.target_date as "targetDate",
        cjr.job_metadata as "jobMetadata",
        cjr.error_message as "errorMessage"
      FROM cron_job_runs cjr
      JOIN cron_jobs cj ON cjr.job_id = cj.id
      WHERE cj.job_name = 'settle_confirmed_transactions'
      ORDER BY cjr.started_at DESC
      LIMIT $1 OFFSET $2
    `;

    const result = await query(sql, [size, offset]);

    return {
      content: result.rows as any[],
      totalElements,
    };
  } catch (error) {
    console.error('Settlement service query error:', error);
    throw error;
  }
}

/**
 * 특정 실행 이력을 조회합니다.
 */
export async function getSettlementRunById(runId: string): Promise<SettlementRun | null> {
  try {
    const sql = `
      SELECT 
        cjr.id::text,
        cjr.status::text as status,
        cjr.started_at as "startedAt",
        cjr.finished_at as "finishedAt",
        cjr.processed_count as "processedCount",
        cjr.target_date as "targetDate",
        cjr.job_metadata as "jobMetadata",
        cjr.error_message as "errorMessage"
      FROM cron_job_runs cjr
      WHERE cjr.id = $1
    `;

    const result = await query(sql, [runId]);
    
    if (result.rows.length === 0) return null;

    return result.rows[0] as SettlementRun;
  } catch (error) {
    console.error('Settlement detail service query error:', error);
    throw error;
  }
}

/**
 * 특정 실행 이력에 대한 S3 파일 경로를 생성합니다.
 */
export function getSettlementS3Path(targetDate: string): string {
  // 경로 규칙: erp-trans/YYYY/MM/normal/erp_normal_YYYY-MM-DD.csv
  const parts = targetDate.split('-');
  if (parts.length !== 3) return `erp-trans/unknown/erp_normal_${targetDate}.csv`;
  
  const year = parts[0];
  const month = parts[1];
  
  return `erp-trans/${year}/${month}/normal/erp_normal_${targetDate}.csv`;
}

/**
 * 실행 정보에서 타겟 날짜를 가져오거나 시작 시간 기준으로 추정합니다.
 */
export function getRunTargetDate(run: SettlementRun): string {
  if (run.targetDate) return run.targetDate;
  
  // 시작 날짜에서 하루를 뺀 날짜를 타겟으로 추정 (관례상)
  const started = new Date(run.startedAt);
  started.setDate(started.getDate() - 1);
  return started.toISOString().split('T')[0];
}

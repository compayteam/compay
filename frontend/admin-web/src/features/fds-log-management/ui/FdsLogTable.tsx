'use client';

import React from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import {
  FdsLogItem,
  FdsSeverity,
  FdsDetectionType,
  FdsReviewStatus,
} from '../model/types';

interface FdsLogTableProps {
  logs: FdsLogItem[];
}

/** FDS 심각도에 대응하는 한국어 레이블 맵핑 */
const SEVERITY_LABEL: Record<FdsSeverity, string> = {
  LOW: '낮음',
  MEDIUM: '중간',
  HIGH: '높음',
  CRITICAL: '위험',
};

/** FDS 탐지 유형에 대응하는 한국어 레이블 맵핑 */
const DETECTION_TYPE_LABEL: Record<FdsDetectionType, string> = {
  LOCATION_ANOMALY: '위치 이상',
  AMOUNT_ANOMALY: '금액 이상',
  VELOCITY_ANOMALY: '속도 이상',
  MERCHANT_ANOMALY: '가맹점 이상',
};

/** FDS 검토 상태에 대응하는 한국어 레이블 맵핑 */
const REVIEW_STATUS_LABEL: Record<FdsReviewStatus, string> = {
  PENDING: '미검토',
  REVIEWED: '검토완료',
  FALSE_POSITIVE: '오탐',
};

/**
 * 이상 결제 로그 목록을 표시하는 테이블 컴포넌트
 * @param {FdsLogTableProps} props - logs 데이터
 * @returns {JSX.Element} FDS 로그 테이블
 */
export const FdsLogTable = ({ logs }: FdsLogTableProps): React.ReactNode => {
  return (
    <Table className="shadow-sm">
      <TableHeader>
        <TableRow>
          <TableHead>로그 ID</TableHead>
          <TableHead>직원</TableHead>
          <TableHead>부서</TableHead>
          <TableHead>가맹점</TableHead>
          <TableHead>금액 (원)</TableHead>
          <TableHead>탐지 유형</TableHead>
          <TableHead>심각도</TableHead>
          <TableHead>위험 점수</TableHead>
          <TableHead>탐지 일시</TableHead>
          <TableHead>검토 상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.length === 0 ? (
          <TableRow>
            <TableCell
              className="text-center py-10 text-gray-400"
              {...({ colSpan: 10 } as React.TdHTMLAttributes<HTMLTableCellElement>)}
            >
              표시할 이상 결제 로그가 없습니다.
            </TableCell>
          </TableRow>
        ) : (
          logs.map((log) => (
            <TableRow key={log.fds_log_id}>
              {/* 로그 ID */}
              <TableCell className="text-blue-600 font-mono font-bold">
                #{log.fds_log_id}
              </TableCell>
              {/* 직원 이름 */}
              <TableCell className="font-medium text-gray-900">
                {log.employee.name}
              </TableCell>
              {/* 부서 배지 */}
              <TableCell>
                <Badge variant="DEFAULT">{log.employee.department}</Badge>
              </TableCell>
              {/* 가맹점 */}
              <TableCell className="font-medium text-gray-900">
                {log.merchant_name}
              </TableCell>
              {/* 금액 */}
              <TableCell className="font-bold text-gray-900">
                {log.amount.toLocaleString()}
              </TableCell>
              {/* 탐지 유형 */}
              <TableCell className="text-gray-600 font-medium">
                {DETECTION_TYPE_LABEL[log.detection_type]}
              </TableCell>
              {/* 심각도 배지 */}
              <TableCell>
                <Badge variant={log.severity}>
                  {SEVERITY_LABEL[log.severity]}
                </Badge>
              </TableCell>
              {/* 위험 점수 */}
              <TableCell>
                <span
                  className={`font-bold font-mono ${
                    log.risk_score >= 80
                      ? 'text-red-600'
                      : log.risk_score >= 50
                      ? 'text-orange-500'
                      : 'text-gray-500'
                  }`}
                >
                  {log.risk_score}
                </span>
                <span className="text-xs text-gray-400">/100</span>
              </TableCell>
              {/* 탐지 일시 */}
              <TableCell className="text-gray-400 text-xs font-medium">
                {new Date(log.detected_at).toLocaleString('ko-KR')}
              </TableCell>
              {/* 검토 상태 배지 */}
              <TableCell>
                <Badge variant={log.review_status}>
                  {REVIEW_STATUS_LABEL[log.review_status]}
                </Badge>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

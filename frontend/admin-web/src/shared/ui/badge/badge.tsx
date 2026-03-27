import React from 'react';

/**
 * Badge에서 사용 가능한 variant 목록
 * - 부서: IT, HR
 * - 결제/영수증 상태: APPROVED, PENDING, REJECTED, CANCELLED
 * - FDS 심각도: LOW, MEDIUM, HIGH, CRITICAL
 * - FDS 검토 상태: REVIEWED, FALSE_POSITIVE
 */
export type BadgeVariant =
  | 'IT'
  | 'HR'
  | 'APPROVED'
  | 'PENDING'
  | 'REJECTED'
  | 'CANCELLED'
  | 'COMPOSITE'
  | 'LOW'
  | 'ACTIVE' 
  | 'INACTIVE'
  | 'BLOCKED'
  | 'MEDIUM'
  | 'HIGH'
  | 'CRITICAL'
  | 'REVIEWED'
  | 'FALSE_POSITIVE'
  | 'DEFAULT'
  | 'FAILED'
  | 'SUCCESS'
  | 'COMPLETED'
  | 'SETTLED';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

/**
 * 상태 및 부서 표시를 위한 배지 컴포넌트
 * @param {BadgeProps} props - children, variant, className
 * @returns {JSX.Element} 스타일링된 배지
 */
export const Badge = ({ children, variant = 'DEFAULT', className = '' }: BadgeProps): React.ReactNode => {
  // variant에 대응하는 색상 스타일 맵핑
  const variantStyles: Record<BadgeVariant, string> = {
    // 부서
    IT: 'bg-blue-50 text-blue-600 border-blue-100',
    HR: 'bg-orange-50 text-orange-600 border-orange-100',
    // 결제/영수증 상태
    APPROVED: 'bg-green-50 text-green-600 border-green-100',
    PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    REJECTED: 'bg-red-50 text-red-600 border-red-100',
    CANCELLED: 'bg-gray-100 text-gray-500 border-gray-200',
    ACTIVE: 'bg-green-50 text-green-700 border-green-200',
    INACTIVE: 'bg-gray-100 text-gray-500 border-gray-200',
    BLOCKED: 'bg-red-50 text-red-700 border-red-200',
    COMPOSITE: 'bg-purple-50 text-purple-600 border-purple-100',
    FAILED: 'bg-red-50 text-red-600 border-red-100',
    SUCCESS: 'bg-green-50 text-green-600 border-green-100',
    // FDS 심각도
    LOW: 'bg-blue-50 text-blue-500 border-blue-100',
    MEDIUM: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    HIGH: 'bg-orange-50 text-orange-600 border-orange-100',
    CRITICAL: 'bg-red-50 text-red-600 border-red-100',
    // FDS 검토 상태
    REVIEWED: 'bg-green-50 text-green-600 border-green-100',
    FALSE_POSITIVE: 'bg-gray-100 text-gray-500 border-gray-200',
    COMPLETED: 'bg-blue-50 text-blue-600 border-blue-100',
    SETTLED: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    // 기본값
    DEFAULT: 'bg-gray-50 text-gray-600 border-gray-100',
  };

  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors';
  const selectedStyle = variantStyles[variant] ?? variantStyles.DEFAULT;

  return (
    <span className={`${baseStyles} ${selectedStyle} ${className}`}>
      {children}
    </span>
  );
};

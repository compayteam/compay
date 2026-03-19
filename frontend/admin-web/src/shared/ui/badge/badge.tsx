import React from 'react';

type BadgeVariant = 'IT' | 'HR' | 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED' | 'ACTIVE' | 'INACTIVE' | 'DEFAULT';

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
  // 변수명이나 타입에 맞는 색상 맵핑
  const variantStyles: Record<BadgeVariant, string> = {
    IT: 'bg-blue-50 text-blue-600 border-blue-100',
    HR: 'bg-orange-50 text-orange-600 border-orange-100',
    APPROVED: 'bg-green-50 text-green-600 border-green-100',
    PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    REJECTED: 'bg-red-50 text-red-600 border-red-100',
    CANCELLED: 'bg-gray-100 text-gray-500 border-gray-200',
    ACTIVE: 'bg-green-50 text-green-700 border-green-200',
    INACTIVE: 'bg-gray-100 text-gray-500 border-gray-200',
    DEFAULT: 'bg-gray-50 text-gray-600 border-gray-100',
  };

  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors';
  const selectedStyle = variantStyles[variant] || variantStyles.DEFAULT;

  return (
    <span className={`${baseStyles} ${selectedStyle} ${className}`}>
      {children}
    </span>
  );
};

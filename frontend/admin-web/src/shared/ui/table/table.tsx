import React from 'react';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 데이터 목록을 표시하기 위한 기본 테이블 컴포넌트
 */
export const Table = ({ children, className = '', ...props }: TableProps & React.HTMLAttributes<HTMLDivElement>): React.ReactNode => (
  <div className={`w-full overflow-x-auto rounded-xl border border-gray-100 bg-white ${className}`} {...props}>
    <table className="w-full text-left text-sm border-collapse">
      {children}
    </table>
  </div>
);

/**
 * 테이블 헤더 컴포넌트
 */
export const TableHeader = ({ children, className = '', ...props }: TableProps & React.HTMLAttributes<HTMLTableSectionElement>): React.ReactNode => (
  <thead className={`bg-gray-50/50 text-gray-500 font-medium ${className}`} {...props}>
    {children}
  </thead>
);

/**
 * 테이블 본문 컴포넌트
 */
export const TableBody = ({ children, className = '', ...props }: TableProps & React.HTMLAttributes<HTMLTableSectionElement>): React.ReactNode => (
  <tbody className={`divide-y divide-gray-50 ${className}`} {...props}>
    {children}
  </tbody>
);

/**
 * 테이블 행 컴포넌트
 */
export const TableRow = ({ children, className = '', ...props }: TableProps & React.HTMLAttributes<HTMLTableRowElement>): React.ReactNode => (
  <tr className={`hover:bg-gray-50/30 transition-colors group ${className}`} {...props}>
    {children}
  </tr>
);

/**
 * 테이블 셀(헤더) 컴포넌트
 */
export const TableHead = ({ children, className = '', ...props }: TableProps & React.ThHTMLAttributes<HTMLTableCellElement>): React.ReactNode => (
  <th className={`px-6 py-4 font-medium whitespace-nowrap ${className}`} {...props}>
    {children}
  </th>
);

/**
 * 테이블 셀(데이터) 컴포넌트
 */
export const TableCell = ({ children, className = '', ...props }: TableProps & React.TdHTMLAttributes<HTMLTableCellElement>): React.ReactNode => (
  <td className={`px-6 py-4 items-center whitespace-nowrap text-gray-700 ${className}`} {...props}>
    {children}
  </td>
);

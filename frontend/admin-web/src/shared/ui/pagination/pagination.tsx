'use client';

import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalElements: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  isPending?: boolean;
}

/**
 * 전역적으로 사용 가능한 페이지네이션 컴포넌트
 */
export const Pagination = ({
  currentPage,
  totalElements,
  pageSize,
  onPageChange,
  isPending = false,
}: PaginationProps): React.ReactNode => {
  const totalPages = Math.ceil(totalElements / pageSize);
  
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    let startPage = Math.max(0, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 5);

    if (endPage - startPage < 5) {
      startPage = Math.max(0, endPage - 5);
    }

    for (let i = startPage; i < endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className={`flex items-center justify-between px-4 py-8 bg-white border-t border-gray-100 rounded-b-2xl transition-opacity duration-300 ${isPending ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 0}
          className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          이전
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
          className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          다음
        </button>
      </div>
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium">
            전체 <span className="font-bold text-gray-900">{totalElements}</span>개 중{' '}
            <span className="font-bold text-gray-900">{currentPage * pageSize + 1}</span> -{' '}
            <span className="font-bold text-gray-900">
              {Math.min((currentPage + 1) * pageSize, totalElements)}
            </span>{' '}
            결과 표시
          </p>
        </div>
        <div>
          <nav className="isolate inline-flex -space-x-px rounded-xl shadow-sm bg-gray-50/50 p-1" aria-label="Pagination">
            {/* 처음으로 가기 */}
            <button
              onClick={() => onPageChange(0)}
              disabled={currentPage === 0}
              className="relative inline-flex items-center rounded-lg px-2 py-2 text-gray-400 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              title="처음 페이지"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M15.79 5.23a.75.75 0 011.06 1.06L12.832 10l4.018 3.71a.75.75 0 11-1.06 1.06l-5.25-5.25a.75.75 0 010-1.06l5.25-5.25z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M9.79 5.23a.75.75 0 011.06 1.06L6.832 10l4.018 3.71a.75.75 0 11-1.06 1.06l-5.25-5.25a.75.75 0 010-1.06l5.25-5.25z" clipRule="evenodd" />
              </svg>
            </button>

            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 0}
              className="relative inline-flex items-center rounded-lg px-2 py-2 text-gray-400 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 011.06 1.06L9.832 10l3.018 3.71a.75.75 0 11-1.06 1.06l-4.25-4.25a.75.75 0 010-1.06l4.25-4.25z" clipRule="evenodd" />
              </svg>
            </button>
            
            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`relative inline-flex items-center rounded-lg px-4 py-2 text-sm font-bold transition-all focus:z-20 ${
                  currentPage === page
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                    : 'text-gray-500 hover:bg-white hover:text-blue-600'
                }`}
              >
                {page + 1}
              </button>
            ))}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className="relative inline-flex items-center rounded-lg px-2 py-2 text-gray-400 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01-1.06-1.06L9.168 10 6.15 6.29a.75.75 0 111.06-1.06l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25z" clipRule="evenodd" />
              </svg>
            </button>

            {/* 마지막으로 가기 */}
            <button
              onClick={() => onPageChange(totalPages - 1)}
              disabled={currentPage === totalPages - 1}
              className="relative inline-flex items-center rounded-lg px-2 py-2 text-gray-400 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              title="마지막 페이지"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.21 14.77a.75.75 0 01-1.06-1.06L7.168 10 3.15 6.29a.75.75 0 111.06-1.06l5.25 4.25a.75.75 0 010 1.06l-5.25 4.25z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M10.21 14.77a.75.75 0 01-1.06-1.06L13.168 10 9.15 6.29a.75.75 0 111.06-1.06l5.25 4.25a.75.75 0 010 1.06l-5.25 4.25z" clipRule="evenodd" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

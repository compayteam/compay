'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/shared/lib/apiClient';
import { useAuthStore } from '@/shared/store/auth-store';

interface ProfileDropdownProps {
  name: string;
  email: string;
}

export const ProfileDropdown = ({ name, email }: ProfileDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    try {
      await apiClient.post('/api/v1/admin/auth/logout');
      // 프론트엔드 In-memory 상태(Zustand) 지우기
      useAuthStore.getState().clearAuth();
      // 로그인 페이지로 리다이렉트
      window.location.href = '/login';
    } catch (e) {
      console.error('Logout request failed', e);
    }
  };

  return (
    <div className="mt-auto p-6 border-t border-gray-50 relative" ref={dropdownRef}>
      {/* 팝업 드롭다운 */}
      {isOpen && (
        <div className="absolute bottom-[calc(100%-10px)] left-6 w-[calc(100%-48px)] bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 transform origin-bottom animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="p-4 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm">👤</span>
              <div>
                <p className="text-sm font-bold text-gray-900">{name}</p>
                <p className="text-xs text-gray-500">관리자 계정</p>
              </div>
            </div>
          </div>
          <div className="py-2">
            <button className="w-full px-4 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
              <span className="text-gray-400">⚙️</span>
              계정 설정
            </button>
            <button 
              onClick={handleLogout}
              className="w-full px-4 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
            >
              <span className="text-gray-400">🔄</span>
              로그아웃
            </button>
          </div>
        </div>
      )}

      {/* 프로필 누르는 부분 */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3 hover:bg-gray-50 p-2 -mx-2 rounded-xl transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">👤</div>
          <div>
            <p className="text-sm font-semibold text-gray-900 line-clamp-1">{name}</p>
            <p className="text-xs text-gray-400 font-medium line-clamp-1">{email}</p>
          </div>
        </div>
      </button>
    </div>
  );
};

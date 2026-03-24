'use client';

import React, { useState, useEffect } from 'react';
import { Employee, MemberStatus } from '../model/types';
import { createMember } from '../api/create-member';
import { updateMember } from '../api/update-member';
import { updateMemberStatus } from '../api/update-member-status';
import { Input } from '@/shared/ui/input/input';

interface MemberFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  member?: Employee | null; // null이면 생성, 값이 있으면 수정
}

/**
 * 사원 등록 및 수정을 위한 모달 컴포넌트
 * UI 일관성을 위해 프리미엄 디자인이 적용되었습니다.
 */
export const MemberFormModal = ({ isOpen, onClose, onSuccess, member }: MemberFormModalProps) => {
  const isEdit = !!member;
  
  // 폼 상태 관리
  const [formData, setFormData] = useState({
    companyId: 1,
    departmentId: '',
    loginId: '',
    password: '',
    name: '',
    email: '',
    position: '',
    isBlocked: false,
    accountStatus: 'ACTIVE' as MemberStatus
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 모달이 열리거나 수정 대상이 변경될 때 폼 초기화
  useEffect(() => {
    if (member) {
      setFormData({
        companyId: parseInt(member.company_id, 10),
        departmentId: member.department_id,
        loginId: member.login_id,
        password: '', // 수정 시 비밀번호는 필수 아님 (여기서는 제외)
        name: member.name,
        email: member.email,
        position: member.position || '',
        isBlocked: member.is_blocked,
        accountStatus: member.status
      });
    } else {
      setFormData({
        companyId: 1,
        departmentId: '',
        loginId: '',
        password: '',
        name: '',
        email: '',
        position: '',
        isBlocked: false,
        accountStatus: 'ACTIVE'
      });
    }
  }, [member, isOpen]);

  if (!isOpen) return null;

  /**
   * 폼 전송 핸들러
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isEdit && member) {
        await updateMember(member.employee_id, {
          departmentId: parseInt(formData.departmentId, 10),
          position: formData.position,
          isBlocked: formData.isBlocked
        });

        if (formData.accountStatus !== member.status) {
          await updateMemberStatus(member.employee_id, formData.accountStatus);
        }
      } else {
        await createMember({
          ...formData,
          companyId: Number(formData.companyId),
          departmentId: Number(formData.departmentId)
        });
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      const errorData = err.response?.data;
      setError(errorData?.message || '처리 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-4xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[95vh]">
        {/* 헤더 섹션 */}
        <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              {isEdit ? '사원 정보 수정' : '신규 사원 등록'}
            </h2>
            <p className="text-[10px] text-blue-500 font-black uppercase tracking-widest mt-1">
              {isEdit ? '사원 프로필 정보 수정' : '신규 사원 계정 생성'}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900"
          >
             <span className="text-2xl">✕</span>
          </button>
        </div>

        {/* 폼 본문 (스크롤 지원) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-2xl text-red-700 text-sm font-bold flex items-center gap-3 shadow-sm">
              <span className="text-xl">⚠️</span> {error}
            </div>
          )}

          {/* 생성 시에만 노출되는 필드 */}
          {!isEdit && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Input
                  label="로그인 ID"
                  placeholder="ID 입력"
                  required
                  value={formData.loginId}
                  onChange={(e) => setFormData({ ...formData, loginId: e.target.value })}
                  className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
                />
                <Input
                  label="비밀번호"
                  type="password"
                  placeholder="비밀번호 입력"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Input
                  label="이름"
                  placeholder="성함 입력"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
                />
                <Input
                  label="이메일"
                  type="email"
                  placeholder="사용자@회사.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
                />
              </div>
            </div>
          )}

          {/* 공통 수정 가능 필드 */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Input
                label="부서 번호"
                type="number"
                placeholder="부서 번호"
                required
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
              />
              <Input
                label="직책"
                placeholder="예: 대리, 과장"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all h-12 text-sm font-bold"
              />
            </div>

            {isEdit && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-100 group transition-all hover:bg-white hover:shadow-lg hover:shadow-gray-100/50">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${formData.accountStatus === 'INACTIVE' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      {formData.accountStatus === 'INACTIVE' ? '🚫' : '✅'}
                    </div>
                    <div>
                      <label className="text-sm font-black text-gray-900">사원 계정 차단</label>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mt-0.5">접근 권한을 비활성화합니다</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        accountStatus: formData.accountStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
                      })
                    }
                    className={`w-16 h-9 rounded-full transition-all relative outline-none ring-offset-2 focus:ring-2 ${formData.accountStatus === 'INACTIVE' ? 'bg-red-500 ring-red-200' : 'bg-gray-200 ring-gray-100'}`}
                  >
                    <div className={`absolute top-1.5 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${formData.accountStatus === 'INACTIVE' ? 'left-8' : 'left-1.5'}`}></div>
                  </button>
                </div>

                <div className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-100 group transition-all hover:bg-white hover:shadow-lg hover:shadow-gray-100/50">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${formData.isBlocked ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      {formData.isBlocked ? '🔒' : '🔓'}
                    </div>
                    <div>
                      <label className="text-sm font-black text-gray-900">사원 결제 차단</label>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mt-0.5">사고 대응을 위한 결제 기능 제한</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isBlocked: !formData.isBlocked })}
                    className={`w-16 h-9 rounded-full transition-all relative outline-none ring-offset-2 focus:ring-2 ${formData.isBlocked ? 'bg-red-500 ring-red-200' : 'bg-gray-200 ring-gray-100'}`}
                  >
                    <div className={`absolute top-1.5 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${formData.isBlocked ? 'left-8' : 'left-1.5'}`}></div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>

        {/* 푸터 버튼 섹션 */}
        <div className="p-8 border-t border-gray-50 bg-gray-50/10 flex gap-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-8 py-4 border border-gray-200 rounded-2xl font-black text-gray-400 hover:bg-white hover:text-gray-900 transition-all tracking-widest text-xs"
          >
            취소
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-2 px-8 py-4 bg-gray-900 text-white rounded-2xl font-black hover:bg-blue-600 transition-all tracking-widest text-xs shadow-2xl shadow-gray-200 disabled:opacity-50 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-linear-to-r from-blue-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <span className="relative">
              {isLoading ? 'PROCESSING...' : isEdit ? 'SAVE CHANGES' : 'DEPLOY ACCOUNT'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

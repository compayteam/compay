'use client';

import React, { useState, useRef } from 'react';
import { Employee } from '../model/types';
import { MemberTable } from './MemberTable';
import { MemberFormModal } from './MemberFormModal';
import { useRouter } from 'next/navigation';
import { uploadMembers } from '../api/upload-members';

interface MemberDashboardProps {
  initialMembers: Employee[];
  totalElements: number;
}

/**
 * 사원 관리 메인 대시보드 컴포넌트
 * 테이블, 등록/수정 모달, 상단 통계 및 액션 버튼을 통합적으로 관리합니다.
 */
export const MemberDashboard = ({ initialMembers, totalElements }: MemberDashboardProps) => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // 상태 관리
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Employee | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  /**
   * 신규 사원 등록 모달 오픈
   */
  const handleAdd = () => {
    setSelectedMember(null);
    setIsModalOpen(true);
  };

  /**
   * 사원 정보 수정 모달 오픈
   */
  const handleEdit = (member: Employee) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  /**
   * 작업 성공 시 데이터 새로고침
   */
  const handleSuccess = () => {
    router.refresh();
  };

  /**
   * CSV 템플릿 다운로드 핸들러
   */
  const handleDownloadTemplate = () => {
    window.location.href = '/api/v1/admin/employees/template';
  };

  /**
   * CSV 업로드 클릭 핸들러
   */
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  /**
   * 파일 선택 시 업로드 실행
   */
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      if (!confirm(`[${file.name}] 파일을 업로드하여 사원을 대량 등록하시겠습니까?`)) {
        return;
      }
      
      setIsUploading(true);
      const result = await uploadMembers(file);
      
      const { created_count, failed_count, failed_rows } = result.data;
      
      let message = `사원 업로드가 완료되었습니다.\n\n✅ 성공: ${created_count}건\n❌ 실패: ${failed_count}건`;
      
      if (failed_count > 0) {
        message += `\n\n최초 실패 원인: ${failed_rows[0].reason} (${failed_rows[0].row}행)`;
      }
      
      alert(message);
      router.refresh();
    } catch (err: any) {
      console.error('CSV upload error:', err);
      alert('CSV 파일을 처리하는 중 오류가 발생했습니다. 양식을 다시 확인해 주세요.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <>
      {/* CSV 업로드를 위한 숨겨진 인풋 */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".csv"
        className="hidden"
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[600px] animate-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row lg:items-center justify-between bg-gray-50/30 gap-6">
          <div className="flex items-center gap-4">
             <div>
                <h3 className="font-bold text-gray-900 text-lg">전체 소속 사원 리스트</h3>
             </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* 통계 정보 */}
            <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-gray-100 text-sm">
              <span className="font-medium text-gray-500">전체 사원</span>
              <span className="font-bold text-gray-900">{totalElements}</span>
            </div>

            <div className="w-px h-6 bg-gray-100 mx-1 hidden lg:block"></div>

            {/* 템플릿 다운로드 버튼 */}
            <button
                onClick={handleDownloadTemplate}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-gray-400 hover:text-gray-900 transition-all flex items-center gap-2"
            >
              템플릿
            </button>

            {/* CSV 대량 업로드 버튼 */}
            <button
                onClick={handleUploadClick}
                disabled={isUploading}
                className="px-4 py-2 bg-white border border-blue-100 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isUploading ? '업로드 중...' : '대량 업로드'}
            </button>

            {/* 신규 등록 버튼 */}
            <button
                onClick={handleAdd}
                className="px-5 py-2.5 bg-gray-900 text-white rounded-lg font-bold text-sm hover:bg-blue-600 transition-all shadow-sm active:scale-95 flex items-center gap-2"
            >
              <span>+</span> 
              신규 사원 등록
            </button>
          </div>
        </div>
        
        {/* 사원 목록 테이블 영역 */}
        <div className="flex-1">
          <MemberTable members={initialMembers} onEdit={handleEdit} />
        </div>
      </div>

      {/* 사원 등록/수정 통합 모달 */}
      <MemberFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
        member={selectedMember}
      />
    </>
  );
};

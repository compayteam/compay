'use client';

import React, { useState } from 'react';
import { Employee, MemberStatus } from '../model/types';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { updateMemberStatus } from '../api/update-member-status';
import { useRouter } from 'next/navigation';

interface MemberTableProps {
  members: Employee[];
  onEdit: (member: Employee) => void;
}

/**
 * 사원 관리 목록 테이블 컴포넌트
 * @param {MemberTableProps} props - members: 사원 목록 데이터, onEdit: 수정 핸들러
 */
export const MemberTable = ({ members, onEdit }: MemberTableProps) => {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  /**
   * 상태 토글 핸들러
   */
  const handleToggleStatus = async (employeeId: string, currentStatus: MemberStatus) => {
    const isActivating = currentStatus === 'INACTIVE';
    const newStatus: MemberStatus = isActivating ? 'ACTIVE' : 'INACTIVE';
    
    if (!confirm(`사원 상태를 ${isActivating ? '활성화' : '비활성'}하시겠습니까?`)) {
      return;
    }

    try {
      setLoadingId(employeeId);
      await updateMemberStatus(employeeId, newStatus);
      
      // 데이터 갱신
      router.refresh();
      
      alert(`성공적으로 ${isActivating ? '활성' : '비활성'} 되었습니다.`);
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('상태 변경 중 오류가 발생했습니다.');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>이름 / ID</TableHead>
          <TableHead>이메일</TableHead>
          <TableHead>직책</TableHead>
          <TableHead>상태</TableHead>
          <TableHead className="text-right pr-10">관리 옵션</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center py-20 text-gray-400 font-medium">
              등록된 사원이 없습니다.
            </TableCell>
          </TableRow>
        ) : (
          members.map((member) => (
            <TableRow key={member.employee_id} className="hover:bg-gray-50/50 transition-colors">
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">{member.name}</span>
                  <span className="text-[10px] text-gray-400 font-bold tabular-nums tracking-tight">@{member.login_id}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-gray-600 font-medium text-sm">{member.email}</span>
              </TableCell>
              <TableCell>
                <span className="px-2.5 py-1 bg-gray-50 border border-gray-100 rounded-lg text-gray-500 text-[10px] font-black uppercase tracking-wider">
                  {member.position || '미지정'}
                </span>
              </TableCell>
              <TableCell>
                <Badge variant={member.status}>
                  {member.status === 'ACTIVE' ? '활성' : '비활성'}
                </Badge>
              </TableCell>
              <TableCell className="text-right pr-10">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleToggleStatus(member.employee_id, member.status)}
                    disabled={loadingId === member.employee_id}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm border ${
                      member.status === 'ACTIVE' 
                        ? 'text-red-600 bg-white border-red-100 hover:bg-red-50 hover:border-red-200' 
                        : 'text-blue-600 bg-white border-blue-100 hover:bg-blue-50 hover:border-blue-200'
                    } disabled:opacity-50 disabled:cursor-not-allowed active:scale-95`}
                  >
                    {loadingId === member.employee_id 
                      ? '...' 
                      : member.status === 'ACTIVE' ? 'BLOCK' : 'UNBLOCK'
                    }
                  </button>
                  <button
                    onClick={() => onEdit(member)}
                    className="px-4 py-2 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-gray-100 hover:shadow-blue-100 active:scale-95"
                  >
                    EDIT
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

'use client';

import React, { useState } from 'react';
import { Employee, MemberStatus } from '../model/types';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { updateMemberStatus } from '../api/update-member-status';
import { useRouter } from 'next/navigation';

interface MemberTableProps {
  members: Employee[];
}

/**
 * 사원 관리 목록 테이블 컴포넌트
 * @param {MemberTableProps} props - members: 사원 목록 데이터
 */
export const MemberTable = ({ members }: MemberTableProps) => {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleToggleStatus = async (employeeId: string, currentStatus: MemberStatus) => {
    const isActivating = currentStatus === 'INACTIVE';
    const newStatus: MemberStatus = isActivating ? 'ACTIVE' : 'INACTIVE';
    
    // 이 부분은 나중에 디자인에 맞는 모달로 대체 가능
    if (!confirm(`사원 상태를 ${isActivating ? '활성화' : '비활성화'}하시겠습니까?`)) {
      return;
    }

    try {
      setLoadingId(employeeId);
      await updateMemberStatus(employeeId, newStatus);
      
      // 서버 컴포넌트 데이터 갱신
      router.refresh();
      
      // 간단한 피드백 (Toast 등이 있다면 교체 권장)
      alert(`성공적으로 ${isActivating ? '활성화' : '비활성화'}되었습니다.`);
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
          <TableHead className="text-right">관리 옵션</TableHead>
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
            <TableRow key={member.employee_id}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">{member.name}</span>
                  <span className="text-xs text-gray-400 tabular-nums">@{member.login_id}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-gray-600 font-medium">{member.email}</span>
              </TableCell>
              <TableCell>
                <span className="px-2 py-1 bg-gray-50 rounded text-gray-600 text-xs font-semibold">
                  {member.position || '미지정'}
                </span>
              </TableCell>
              <TableCell>
                <Badge variant={member.status}>
                  {member.status === 'ACTIVE' ? '활성' : '비활성'}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <button
                  onClick={() => handleToggleStatus(member.employee_id, member.status)}
                  disabled={loadingId === member.employee_id}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm border ${
                    member.status === 'ACTIVE' 
                      ? 'text-red-600 bg-white border-red-100 hover:bg-red-50 active:bg-red-100' 
                      : 'text-blue-600 bg-white border-blue-100 hover:bg-blue-50 active:bg-blue-100'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {loadingId === member.employee_id 
                    ? '처리 중...' 
                    : member.status === 'ACTIVE' ? '차단/비활성' : '정지 해제/활성'
                  }
                </button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

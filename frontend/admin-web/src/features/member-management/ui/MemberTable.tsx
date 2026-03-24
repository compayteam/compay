'use client';

import React, { useState } from 'react';
import { Employee, MemberStatus } from '../model/types';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { updateMemberStatus } from '../api/update-member-status';
import { blockMemberPayment } from '../api/block-member-payment';
import { unblockMemberPayment } from '../api/unblock-member-payment';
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
  const [loadingState, setLoadingState] = useState<{
    employeeId: string;
    action: 'account' | 'payment';
    mode: 'block' | 'unblock';
  } | null>(null);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    variant: 'success' | 'error';
  }>({
    isOpen: false,
    title: '',
    message: '',
    variant: 'success'
  });
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: '확인',
    cancelLabel: '취소',
    onConfirm: () => undefined
  });

  const openModal = (title: string, message: string, variant: 'success' | 'error' = 'success') => {
    setModalState({ isOpen: true, title, message, variant });
  };

  const openConfirm = (options: {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
  }) => {
    setConfirmState({
      isOpen: true,
      title: options.title,
      message: options.message,
      confirmLabel: options.confirmLabel ?? '확인',
      cancelLabel: options.cancelLabel ?? '취소',
      onConfirm: options.onConfirm
    });
  };

  /**
   * 상태 토글 핸들러
   */
  const handleToggleStatus = async (employeeId: string, currentStatus: MemberStatus) => {
    const isActivating = currentStatus === 'INACTIVE';
    const newStatus: MemberStatus = isActivating ? 'ACTIVE' : 'INACTIVE';

    openConfirm({
      title: '계정 상태 변경',
      message: `사원 계정을 ${isActivating ? '활성화' : '비활성'}하시겠습니까?`,
      confirmLabel: isActivating ? '활성화' : '비활성',
      onConfirm: async () => {
        try {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
          setLoadingState({ employeeId, action: 'account', mode: isActivating ? 'unblock' : 'block' });
          await updateMemberStatus(employeeId, newStatus);

          // 데이터 갱신
          router.refresh();

          openModal('처리 완료', `사원 계정이 ${isActivating ? '활성화' : '비활성화'}되었습니다.`, 'success');
        } catch (error) {
          console.error('Failed to update status:', error);
          openModal('처리 실패', '사원 계정 상태 변경 중 오류가 발생했습니다.', 'error');
        } finally {
          setLoadingState(null);
        }
      }
    });
  };

  /**
   * 결제 차단 토글 핸들러
   */
  const handleTogglePaymentBlock = async (employeeId: string, isBlocked: boolean) => {
    if (isBlocked) {
      openConfirm({
        title: '결제 차단 해제',
        message: '사원의 결제 차단을 해제하시겠습니까?',
        confirmLabel: '해제',
        onConfirm: async () => {
          try {
            setConfirmState((prev) => ({ ...prev, isOpen: false }));
            setLoadingState({ employeeId, action: 'payment', mode: 'unblock' });
            await unblockMemberPayment(employeeId);
            router.refresh();
            openModal('처리 완료', '결제 차단이 해제되었습니다.', 'success');
          } catch (error) {
            console.error('Failed to unblock payment:', error);
            openModal('처리 실패', '결제 차단 해제 중 오류가 발생했습니다.', 'error');
          } finally {
            setLoadingState(null);
          }
        }
      });

      return;
    }

    openConfirm({
      title: '결제 차단',
      message: '사원의 결제를 차단하시겠습니까?',
      confirmLabel: '차단',
      onConfirm: async () => {
        try {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
          setLoadingState({ employeeId, action: 'payment', mode: 'block' });
          await blockMemberPayment(employeeId);
          router.refresh();
          openModal('처리 완료', '결제 차단이 완료되었습니다.', 'success');
        } catch (error) {
          console.error('Failed to block payment:', error);
          openModal('처리 실패', '결제 차단 중 오류가 발생했습니다.', 'error');
        } finally {
          setLoadingState(null);
        }
      }
    });
  };

  return (
    <>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>이름 / ID</TableHead>
          <TableHead>이메일</TableHead>
          <TableHead>직책</TableHead>
          <TableHead>계정 상태</TableHead>
          <TableHead>결제</TableHead>
          <TableHead className="text-right pr-10">관리 옵션</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center py-20 text-gray-400 font-medium">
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
              <TableCell>
                <Badge variant={member.is_blocked ? 'BLOCKED' : 'SUCCESS'}>
                  {member.is_blocked ? '차단' : '정상'}
                </Badge>
              </TableCell>
              <TableCell className="text-right pr-10">
                <div className="flex items-center justify-end gap-2">
                  {(() => {
                    const isAccountLoading =
                      loadingState?.employeeId === member.employee_id &&
                      loadingState?.action === 'account';
                    const isPaymentLoading =
                      loadingState?.employeeId === member.employee_id &&
                      loadingState?.action === 'payment';

                    return (
                      <>
                  <button
                    onClick={() => handleToggleStatus(member.employee_id, member.status)}
                    disabled={isAccountLoading || isPaymentLoading}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm border ${
                      member.status === 'ACTIVE' 
                        ? 'text-red-600 bg-white border-red-100 hover:bg-red-50 hover:border-red-200' 
                        : 'text-blue-600 bg-white border-blue-100 hover:bg-blue-50 hover:border-blue-200'
                    } disabled:opacity-50 disabled:cursor-not-allowed active:scale-95`}
                  >
                    {isAccountLoading ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        처리 중
                      </span>
                    ) : (
                      member.status === 'ACTIVE' ? '계정 차단' : '계정 해제'
                    )}
                  </button>
                  <button
                    onClick={() => handleTogglePaymentBlock(member.employee_id, member.is_blocked)}
                    disabled={isAccountLoading || isPaymentLoading}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm border disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 ${
                      member.is_blocked
                        ? 'text-green-600 bg-white border-green-100 hover:bg-green-50 hover:border-green-200'
                        : 'text-red-600 bg-white border-red-100 hover:bg-red-50 hover:border-red-200'
                    }`}
                  >
                    {isPaymentLoading ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        처리 중
                      </span>
                    ) : (
                      member.is_blocked ? '차단 해제' : '결제 차단'
                    )}
                  </button>
                  <button
                    onClick={() => onEdit(member)}
                    disabled={isAccountLoading || isPaymentLoading}
                    className="px-4 py-2 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-gray-100 hover:shadow-blue-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    수정
                  </button>
                      </>
                    );
                  })()}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
      {loadingState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl px-8 py-6 shadow-2xl border border-gray-100 flex items-center gap-4">
            <span className="w-6 h-6 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            <div>
              <p className="text-sm font-black text-gray-900">
                {loadingState.action === 'account'
                  ? '계정 상태 처리 중'
                  : '결제 차단 처리 중'}
              </p>
              <p className="text-xs text-gray-400">잠시만 기다려 주세요.</p>
            </div>
          </div>
        </div>
      )}

      {modalState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-base font-black text-gray-900">{modalState.title}</h3>
              <button
                onClick={() => setModalState({ ...modalState, isOpen: false })}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>
            <div className="px-6 py-6">
              <p className={`text-sm font-medium ${modalState.variant === 'error' ? 'text-red-600' : 'text-gray-700'}`}>
                {modalState.message}
              </p>
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={() => setModalState({ ...modalState, isOpen: false })}
                className="w-full h-11 rounded-xl bg-gray-900 text-white font-black text-sm hover:bg-blue-600 transition-colors"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-base font-black text-gray-900">{confirmState.title}</h3>
              <button
                onClick={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>
            <div className="px-6 py-6">
              <p className="text-sm font-medium text-gray-700">{confirmState.message}</p>
            </div>
            <div className="px-6 pb-6 flex gap-2">
              <button
                onClick={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
                className="flex-1 h-11 rounded-xl border border-gray-200 text-gray-600 font-black text-sm hover:bg-gray-50 transition-colors"
              >
                {confirmState.cancelLabel}
              </button>
              <button
                onClick={confirmState.onConfirm}
                className="flex-1 h-11 rounded-xl bg-gray-900 text-white font-black text-sm hover:bg-blue-600 transition-colors"
              >
                {confirmState.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

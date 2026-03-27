'use client';

import React, { useState } from 'react';
import type { CategoryPolicy } from '../model/types';

interface DepartmentPolicyTableProps {
  policies: CategoryPolicy[];
  onUpdate: (policyId: string, newLimit: number) => Promise<unknown>;
}

function formatCurrency(value: string | number): string {
  return `${Number(value).toLocaleString('ko-KR')}원`;
}

export const DepartmentPolicyTable = ({
  policies,
  onUpdate,
}: DepartmentPolicyTableProps): React.ReactNode => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const handleStartEdit = (policy: CategoryPolicy) => {
    setEditingId(policy.policy_id);
    setEditValue(policy.daily_limit);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleSave = async (policyId: string) => {
    const limit = Number(editValue);
    if (Number.isNaN(limit) || limit < 0) {
      return;
    }

    setSaving(true);
    try {
      await onUpdate(policyId, limit);
      setSavedId(policyId);
      setTimeout(() => setSavedId(null), 2000);
      setEditingId(null);
    } catch (error) {
      console.error('Policy update failed', error);
    } finally {
      setSaving(false);
    }
  };

  if (policies.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center text-gray-400">
        <p className="text-base font-medium">현재 부서에 등록된 정책이 없습니다.</p>
        <p className="mt-2 text-sm">위의 입력 영역에서 첫 정책을 바로 추가할 수 있습니다.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm flex flex-col min-h-[600px] bg-white animate-in slide-in-from-bottom-4 duration-500">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            <th className="w-1/2 px-6 py-4 text-left font-semibold text-gray-600">카테고리</th>
            <th className="w-1/3 px-6 py-4 text-right font-semibold text-gray-600">일일 한도</th>
            <th className="w-1/6 px-6 py-4 text-center font-semibold text-gray-600">관리</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {policies.map((policy) => {
            const isEditing = editingId === policy.policy_id;
            const isSaved = savedId === policy.policy_id;

            return (
              <tr
                key={policy.policy_id}
                className={isEditing ? 'bg-blue-50/60 transition-colors' : 'bg-white transition-colors hover:bg-gray-50/60'}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 shrink-0 items-center justify-center rounded-full bg-blue-400"></span>
                    <span className="font-medium text-gray-800">
                      {policy.category_name || `카테고리 #${policy.category_id}`}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4 text-right">
                  {isEditing ? (
                    <div className="flex items-center justify-end gap-2">
                      <input
                        type="number"
                        min={0}
                        value={editValue}
                        onChange={(event) => setEditValue(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            void handleSave(policy.policy_id);
                          }
                          if (event.key === 'Escape') {
                            handleCancel();
                          }
                        }}
                        autoFocus
                        className="w-36 rounded-lg border border-blue-300 px-3 py-1.5 text-right text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                      <span className="text-xs text-gray-500">원</span>
                    </div>
                  ) : (
                    <span className={`font-semibold transition-colors ${isSaved ? 'text-emerald-600' : 'text-gray-800'}`}>
                      {formatCurrency(policy.daily_limit)}
                    </span>
                  )}
                </td>

                <td className="px-6 py-4 text-center">
                  {isEditing ? (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => void handleSave(policy.policy_id)}
                        disabled={saving}
                        className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                      >
                        {saving ? '저장 중...' : '저장'}
                      </button>
                      <button
                        onClick={handleCancel}
                        className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-200"
                      >
                        취소
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStartEdit(policy)}
                      className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-100"
                    >
                      수정
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

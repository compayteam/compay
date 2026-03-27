'use client';

import React, { useMemo, useState, useTransition } from 'react';
import Image from 'next/image';
import { DepartmentPolicyTable } from './DepartmentPolicyTable';
import { getDepartmentPolicies } from '../api/get-department-policies';
import { updateDepartmentPolicy } from '../api/update-department-policy';
import { createDepartmentPolicy } from '../api/create-department-policy';
import type { CategoryPolicy, DepartmentSummary, PolicyCategory } from '../model/types';

interface DepartmentPolicyDashboardProps {
  departments: DepartmentSummary[];
  categories: PolicyCategory[];
  initialPolicies: CategoryPolicy[];
  initialDepartmentId: string;
}

export const DepartmentPolicyDashboard = ({
  departments,
  categories,
  initialPolicies,
  initialDepartmentId,
}: DepartmentPolicyDashboardProps): React.ReactNode => {
  const [selectedDeptId, setSelectedDeptId] = useState(initialDepartmentId);
  const [policies, setPolicies] = useState<CategoryPolicy[]>(initialPolicies);
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [newLimit, setNewLimit] = useState('');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDeptChange = (deptId: string) => {
    setSelectedDeptId(deptId);
    setSelectedCategoryId('');
    setNewLimit('');

    startTransition(async () => {
      try {
        const res = await getDepartmentPolicies(deptId);
        setPolicies(res.data);
      } catch (error) {
        console.error(error);
        showNotification('error', '부서 정책을 불러오지 못했습니다.');
      }
    });
  };

  const handleUpdate = async (policyId: string, dailyLimit: number) => {
    const updated = await updateDepartmentPolicy(policyId, dailyLimit);

    setPolicies((prev) =>
      prev.map((policy) => (policy.policy_id === policyId ? updated : policy)),
    );

    showNotification('success', '일일 한도를 수정했습니다.');
    return updated;
  };

  const handleCreate = async () => {
    const parsedLimit = Number(newLimit);

    if (!selectedCategoryId) {
      showNotification('error', '추가할 카테고리를 선택해주세요.');
      return;
    }

    if (Number.isNaN(parsedLimit) || parsedLimit < 0) {
      showNotification('error', '유효한 일일 한도를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createDepartmentPolicy(selectedDeptId, selectedCategoryId, parsedLimit);
      setPolicies((prev) =>
        [...prev, created].sort((a, b) => a.category_name.localeCompare(b.category_name, 'ko')),
      );
      setSelectedCategoryId('');
      setNewLimit('');
      showNotification('success', '새 정책을 추가했습니다.');
    } catch (error) {
      console.error(error);
      showNotification(
        'error',
        error instanceof Error ? error.message : '정책 추가에 실패했습니다.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDeptName =
    departments.find((department) => department.department_id === selectedDeptId)?.department_name ?? '부서';

  const totalLimit = policies.reduce((sum, policy) => sum + Number(policy.daily_limit), 0);
  const availableCategories = useMemo(
    () => {
      const usedCategoryIds = new Set(policies.map((policy) => policy.category_id));
      return categories.filter((category) => !usedCategoryIds.has(category.category_id));
    },
    [categories, policies],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 shrink-0">
            <Image
              src="/admin-icon/dashboard/active/briefcaseIconActive.svg"
              alt="부서 정책"
              width={22}
              height={22}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">선택된 부서</p>
            <p className="text-lg font-bold text-gray-900">{selectedDeptName}</p>
          </div>
        </div>

        <select
          value={selectedDeptId}
          onChange={(event) => handleDeptChange(event.target.value)}
          disabled={isPending}
          className="min-w-[220px] rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-60"
        >
          {departments.map((department) => (
            <option key={department.department_id} value={department.department_id}>
              {department.department_name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">적용 카테고리 수</p>
          <p className="text-2xl font-bold text-gray-900">
            {isPending ? '...' : policies.length}
            <span className="ml-1 text-sm font-medium text-gray-400">개</span>
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">일일 한도 합계</p>
          <p className="text-2xl font-bold text-blue-600">
            {isPending ? '...' : totalLimit.toLocaleString('ko-KR')}
            <span className="ml-1 text-sm font-medium text-blue-400">원</span>
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">정책 추가</h2>
          <p className="mt-1 text-sm text-gray-500">
            아직 등록되지 않은 카테고리를 선택해 현재 부서에 새 일일 한도를 추가합니다.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_auto]">
          <select
            value={selectedCategoryId}
            onChange={(event) => setSelectedCategoryId(event.target.value)}
            disabled={isPending || isSubmitting || availableCategories.length === 0}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-60"
          >
            <option value="">카테고리를 선택하세요</option>
            {availableCategories.map((category) => (
              <option key={category.category_id} value={category.category_id}>
                {category.category_name} ({category.category_code})
              </option>
            ))}
          </select>

          <input
            type="number"
            min={0}
            value={newLimit}
            onChange={(event) => setNewLimit(event.target.value)}
            placeholder="일일 한도 입력"
            disabled={isPending || isSubmitting || availableCategories.length === 0}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-60"
          />

          <button
            onClick={handleCreate}
            disabled={isPending || isSubmitting || availableCategories.length === 0}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {isSubmitting ? '추가 중...' : '정책 추가'}
          </button>
        </div>

        {availableCategories.length === 0 && (
          <p className="mt-3 text-sm text-gray-500">현재 부서에는 모든 카테고리 정책이 이미 등록되어 있습니다.</p>
        )}
      </div>

      {notification && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg ${
            notification.type === 'success' ? 'bg-emerald-600' : 'bg-red-500'
          }`}
        >
          <span>{notification.type === 'success' ? 'OK' : 'ERR'}</span>
          {notification.message}
        </div>
      )}

      <div className={isPending ? 'pointer-events-none opacity-40 transition-opacity duration-300' : 'transition-opacity duration-300'}>
        <DepartmentPolicyTable policies={policies} onUpdate={handleUpdate} />
      </div>
    </div>
  );
};

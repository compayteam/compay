import React from "react";
import {
  getDepartmentList,
  getDepartmentPolicies,
  getPolicyCategories,
} from "@/services/department-policy.service";
import { DepartmentPolicyDashboard } from "@/features/department-policy/ui/DepartmentPolicyDashboard";

interface PageProps {
  searchParams?: Promise<{ departmentId?: string }>;
}

/**
 * 부서별 카테고리 일일 한도 관리 페이지
 * `department`와 `company_category_policy` 스키마를 기준으로
 * 선택한 부서의 카테고리별 일일 한도를 조회하고 수정한다.
 */
export default async function DepartmentPolicyPage({
  searchParams,
}: PageProps): Promise<React.ReactNode> {
  const departments = await getDepartmentList();
  const resolvedSearchParams = searchParams ? await searchParams : undefined;

  if (departments.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto pb-20 relative">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">부서별 정책 관리</h1>
          <p className="text-gray-500 font-medium mt-1">
            부서와 카테고리 정책이 준비되면 이 화면에서 일일 한도를 관리할 수
            있습니다.
          </p>
        </div>

        <div className="rounded-3xl border border-dashed border-gray-200 bg-white px-8 py-20 text-center">
          <p className="text-lg font-semibold text-gray-700">
            등록된 부서가 없습니다.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            먼저 `department` 데이터를 준비한 뒤 다시 확인해주세요.
          </p>
        </div>
      </div>
    );
  }

  const requestedDepartmentId = resolvedSearchParams?.departmentId;
  const selectedDepartment =
    departments.find(
      (department) => department.department_id === requestedDepartmentId,
    ) ?? departments[0];

  const categories = await getPolicyCategories();
  const initialPolicies = await getDepartmentPolicies(
    selectedDepartment.department_id,
  );
  const totalLimit = initialPolicies.reduce(
    (sum, policy) => sum + Number(policy.daily_limit),
    0,
  );

  return (
    <div className="max-w-[1400px] mx-auto pb-20 relative">
      <div className="mb-8 space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">부서별 정책 관리</h1>
          <p className="text-gray-500 font-medium mt-1">
            부서별 카테고리 일일 한도를 조회하고 수정합니다.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              선택 부서
            </p>
            <p className="mt-2 text-lg font-bold text-gray-900">
              {selectedDepartment.department_name}
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              정책 수
            </p>
            <p className="mt-2 text-lg font-bold text-gray-900">
              {initialPolicies.length}개
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              일일 한도 합계
            </p>
            <p className="mt-2 text-lg font-bold text-blue-600">
              {totalLimit.toLocaleString("ko-KR")}원
            </p>
          </div>
        </div>
      </div>

      <DepartmentPolicyDashboard
        departments={departments}
        categories={categories}
        initialPolicies={initialPolicies}
        initialDepartmentId={selectedDepartment.department_id}
      />
    </div>
  );
}

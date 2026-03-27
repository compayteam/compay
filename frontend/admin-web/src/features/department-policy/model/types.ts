export interface CategoryPolicy {
  policy_id: string;
  department_id: string;
  category_id: string;
  category_name: string;
  daily_limit: string;
  created_at: string;
  updated_at: string;
}

export interface DepartmentSummary {
  department_id: string;
  department_name: string;
}

export interface PolicyCategory {
  category_id: string;
  category_name: string;
  category_code: string;
}

export interface DepartmentPoliciesResponse {
  message: string;
  data: CategoryPolicy[];
}

export interface DepartmentListResponse {
  message: string;
  data: DepartmentSummary[];
}

export interface PolicyCategoriesResponse {
  message: string;
  data: PolicyCategory[];
}

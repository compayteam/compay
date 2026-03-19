export type MemberStatus = 'ACTIVE' | 'INACTIVE';

export interface Employee {
  employee_id: string; // bigint in DB, string in TS
  company_id: string;
  department_id: string;
  login_id: string;
  name: string;
  email: string;
  position: string;
  is_first_login: boolean;
  is_blocked: boolean;
  status: MemberStatus;
  created_at: string;
  updated_at: string;
  department_name?: string; // Optional join field
}

export interface MemberListResponse {
  message: string;
  data: {
    content: Employee[];
    page: number;
    size: number;
    total_elements: number;
  };
}

export interface MemberFilters {
  keyword?: string; // name, login_id, email 통합 검색
  departmentId?: string;
  status?: MemberStatus;
  position?: string;
  sort?: string; // 예: 'created_at,desc'
  page?: number;
  size?: number;
}

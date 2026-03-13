export interface PaymentHistory {
  transaction_id: number;
  request_id: number;
  employee_name: string;
  employee_id: number;
  department_name: string;
  department_id: number;
  merchant_name: string;
  merchant_id: number;
  amount: number;
  status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED';
  approved_at: string;
}

export interface PaymentItem {
  item_name: string;
  quantity: number;
  unit_price: number;
}

export interface PaymentDetail {
  transaction_id: number;
  employee: {
    employee_id: number;
    name: string;
    department: string;
    position: string;
  };
  merchant: {
    merchant_name: string;
    mcc_id: number;
  };
  payment: {
    amount: number;
    currency: string;
    status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED';
    approved_at: string;
  };
  receipt: {
    items: PaymentItem[];
  };
  fds: {
    is_flagged: boolean;
    risk_score: number;
  };
}

export interface PaymentDetailResponse {
  message: string;
  data: PaymentDetail;
}

export interface PaymentListResponse {
  message: string;
  data: {
    content: PaymentHistory[];
    page: number;
    size: number;
    total_elements: number;
  };
}

export interface PaymentFilters {
  from?: string;
  to?: string;
  employeeId?: number;
  departmentId?: number;
  status?: string;
  page?: number;
  size?: number;
}

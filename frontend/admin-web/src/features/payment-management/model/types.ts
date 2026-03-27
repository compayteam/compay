export interface PaymentHistory {
  transaction_id: string;
  request_id: string;
  employee_name: string;
  employee_id: string;
  department_name: string;
  department_id: string;
  merchant_name: string;
  merchant_id: string;
  amount: number;
  status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED' | 'SETTLED' | 'COMPLETED' | 'CONFIRMED';
  approved_at: string;
}

export interface PaymentItem {
  item_name: string;
  quantity: number;
  unit_price: number;
}

export interface PaymentDetail {
  transaction_id: string;
  employee: {
    employee_id: string;
    name: string;
    department: string;
    position: string;
  };
  merchant: {
    merchant_name: string;
    mcc_id: string;
  };
  payment: {
    amount: number;
    currency: string;
    status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED' | 'SETTLED' | 'COMPLETED' | 'CONFIRMED';
    approved_at: string | null;
  };
  receipt: {
    items: PaymentItem[];
  };
  fds: {
    is_flagged: boolean;
    severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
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
  employeeId?: string;
  departmentId?: string;
  status?: string;
  page?: number;
  size?: number;
}

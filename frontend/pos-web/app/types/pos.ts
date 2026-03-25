export type MerchantCategory = "FDS" | "NORMAL";

export type ReceiptItem = {
  name: string;
  price: number;
};

export type ReceiptExample = {
  id: string;
  datetime: string;
  items: ReceiptItem[];
};

export type Merchant = {
  id: number;
  name: string;
  category: MerchantCategory;
  mccCode: string;
  address: string;
  ownerName: string;
  receipts: ReceiptExample[];
};

export type PaymentRequest = {
  qrId: string;
  merchantId: number;
  amount: number;
  mccCode: string;
};

export type PaymentResponse = {
  message: string;
  data: {
    transactionId: string;
    isFdsFlagged: boolean;
  };
};

export type PaymentState =
  | { status: "idle" }
  | { status: "loading"; qrId: string }
  | { status: "success"; qrId: string; transactionId: string; isFdsFlagged: boolean }
  | { status: "error"; qrId: string; message: string };

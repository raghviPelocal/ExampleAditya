export interface initialStatePayment {
  isLoadingPaymentLink: boolean;
  paymentLinkData: PaymentLinkResponse | undefined;
  paymentLinkError: string;
  isLoadingPaymentStatus: boolean;
  paymentStatusData: PaymentStatusResponse | undefined;
  paymentStatusError: string;
  isLoadingPaymentSendLink: boolean;
  paymentSendLinkData: PaymentSendLinkResponse | undefined;
  paymentSendLinkError: string;
}

export interface PaymentLinkResponse {
  statusCode: number;
  message: string;
  data: {
    bypass_mode: boolean;
    pl_order_id: string;
    created_date: string;
    status: string;
    status_code: string;
    links: {
      payment_link_web: string;
    };
  };
}
export interface PaymentStatusResponse {
  statusCode: number;
  message: string;
  data: {
    id: number;
    pl_order_id: string;
    pl_txn_id: string;
    txn_amount: string;
    txn_status: string;
    txn_status_code: string;
    error_code: null | string;
    error_message: null | string;
    // response: string;
    created_at: string;
    updated_at: string;
    is_deleted: boolean;
  };
}
export interface PaymentStatusErrorResponse {
  statusCode: number;
  message: string;
  data: null;
}
export interface SendLinkRequest {
  email: string;
  mobile: number;
  payment_link: string;
}

export interface PaymentSendLinkResponse {
  statusCode: number;
  message: string;
  data: {
    bypass_mode?: boolean;
    date?: string;
    applied_loan_amount?: string;
    loan_eligibility?: string;
    tenure?: string;
    reference_number?: string;
    emi?: string;
    interest_rate?: string;
    credit_score?: string | null;
  };
}
// {
//     "statusCode": 200,
//     "message": "Payment link generated successfully",
//     "data": {
//         "pl_order_id": "ABHFLOR1713513164978",
//         "created_date": "20240419012251",
//         "status": "PENDING",
//         "status_code": "0002",
//         "links": {
//             "payment_link_web": "https://paymentloungeuat.adityabirlacapital.com/pg/api/v2/authRedirect?tranCtx=R939d2448-eda1-4015-8b26-0bb5a1b11416"
//         }
//     }
// }

// { sendPaymentLink
//   "email":"prabhat@binmile.com",
//   "mobile":"9871801654",
//   "payment_link":"https://paymentloungeuat.adityabirlacapital.com/pg/api/v2/authRedirect?tranCtx=Rc9b073f2-0aed-4c64-9d8a-5e50e873bfa9"
// }

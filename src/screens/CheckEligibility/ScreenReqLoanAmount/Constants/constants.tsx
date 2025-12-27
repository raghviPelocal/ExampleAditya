export interface initialStateCEReqLoanAmount {
  isLoading: boolean;
  ceReqLoanAmountData: CEReqLoanAmountResponse | undefined;
  ceReqLoanAmountError: string;
}

export interface CEReqLoanAmountRequest {
  lead_id: number;
  loan_amount: number;
}

export interface CEReqLoanAmountResponse {
  statusCode: number;
  message: string;
  data: object;
}

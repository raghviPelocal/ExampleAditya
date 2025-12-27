export interface BankVerificationRequest {
  account_holder_name: string;
  account_number: string;
  ifsc_code: string;
}

export interface PostBankVerificationResponse {
  statusCode: number;
  message: string | string[];
  data: object;
}

export interface initialStateBankVerification {
  isLoading: boolean;
  postBankVerificationData: PostBankVerificationResponse | undefined;
  postBankVerificationError: string;
}

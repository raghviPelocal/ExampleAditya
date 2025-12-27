export interface initialStateCEEmailVerification {
  isLoadingCEEmail: boolean;
  otpDataCEEmail: CEEmailResponse | undefined;
  otpErrorCEEmail: string;
}

export interface CEEmailResponse {
  statusCode: number;
  message: string;
  data: CEEmailData;
}

interface CEEmailData {
  email: string;
  status: boolean;
  response: string;
}

export interface CEEmailRequest {
  lead_id: number;
  email: string;
}

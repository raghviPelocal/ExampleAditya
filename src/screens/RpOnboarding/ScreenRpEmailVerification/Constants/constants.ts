export interface initialStateRpEmailVerification {
  isLoadingRpEmail: boolean;
  otpDataRpEmail: RpEmailResponse | undefined;
  otpErrorRpEmail: string;
}

export interface RpEmailResponse {
  statusCode: number;
  message: string;
  data: RpEmailData;
}

interface RpEmailData {
  email: string;
  status: boolean;
  response: string;
}

export interface RpEmailRequest {
  email: string;
  newsletter: boolean;
}

export interface initialStateCEPhoneVerification {
  isLoading: boolean;
  ceOtpData: CEOtpResponse | undefined;
  ceOtpError: string;
}

export interface CEPhoneVerifyRequest {
  mobile: number;
}

export interface CEOtpResponse {
  statusCode: number;
  message: string;
  data: {
    mobile: number;
    status: boolean;
    sms: string;
  };
}

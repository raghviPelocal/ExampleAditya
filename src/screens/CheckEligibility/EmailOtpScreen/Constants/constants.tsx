import {CEEmailResponse} from '@screens/CheckEligibility/CheckEligibilityEmailVerification/Constants/constants';

export interface initialStateCEEmailOtp {
  isLoading: boolean;
  isLoadingResend: boolean;
  ceEmailOtpVerifyData: CEEmailOtpVerifyResponse | undefined;
  ceEmailOtpVerifyError: string;
  resendCEEmailOtpData: CEEmailResponse | undefined;
  resendCEEmailOtpError: string;
}

export interface CEEmailOtpRequest {
  email: string;
  otp: number;
  lead_id: number;
}

export interface SuccessCEEmailOtpVerify {
  status: boolean;
  responseCode: number;
  // userInfo?: object;
}

export interface CEEmailOtpVerifyResponse {
  statusCode: number;
  message: string;
  data: SuccessCEEmailOtpVerify;
}

export interface CEEmailResendOtpRequest {
  email: string;
  lead_id: number;
}

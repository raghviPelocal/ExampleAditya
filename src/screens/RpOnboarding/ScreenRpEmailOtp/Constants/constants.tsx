import {RpEmailResponse} from '@screens/RpOnboarding/ScreenRpEmailVerification/Constants/constants';

export interface initialStateRpEmailOtp {
  isLoading: boolean;
  isLoadingResend: boolean;
  emailOtpVerifyData: RpEmailOtpVerifyResponse | undefined;
  emailOtpVerifyError: string;
  resendEmailOtpData: RpEmailResponse | undefined;
  resendEmailOtpError: string;
}

export interface RpEmailOtpRequest {
  email: string;
  otp: number;
}

export interface SuccessEmailOtpVerify {
  status: boolean;
  responseCode: number;
  userInfo?: object;
}

export interface RpEmailOtpVerifyResponse {
  statusCode: number;
  message: string;
  data: SuccessEmailOtpVerify;
}

export interface RpEmailResendOtpRequest {
  email: string;
}

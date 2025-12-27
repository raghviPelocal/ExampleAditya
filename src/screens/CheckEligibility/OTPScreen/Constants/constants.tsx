import {CEOtpResponse} from '@screens/CheckEligibility/MobileScreen/Constants/constants';

export interface initialStateCEPhoneOtp {
  isLoading: boolean;
  isLoadingResend: boolean;
  ceOtpVerifyData: CEPhoneOtpVerifyResponse | undefined;
  ceOtpVerifyError: string;
  resendCEOtpData: CEOtpResponse | undefined;
  resendCEOtpError: string;
  ceLeadDataId: number;
  ceCompletedSteps: number;
  ceCibilScore: string;
  ceMobileNo: string;
  ceEmail: string;
}

export interface CEPhoneOtpRequest {
  mobile: number;
  otp: number;
}

export interface SuccessCEOtpVerify {
  status: boolean;
  responseCode: number;
  leadData: {
    id: number;
    completed_steps: number;
    cibil_score: string;
    mobile_no: string;
    email: string;
  };
}

export interface CEPhoneOtpVerifyResponse {
  statusCode: number;
  message: string;
  data: SuccessCEOtpVerify;
}

export interface CEPhoneResendOtpRequest {
  mobile: number;
}

import {OtpResponse} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Constants/constants';

export interface initialStateRpPhoneOtp {
  isLoading: boolean;
  verifyingOtp: boolean;
  otpVerifyData: RpPhoneOtpVerifyResponse | undefined;
  otpVerifyError: string;
  resendOtpData: OtpResponse | undefined;
  resendOtpError: string;
  isLoadingCaptcha: boolean;
  captchaData: RefreshCaptchaResponse | undefined;
  captchaDataError: string;
}

export interface RpPhoneOtpRequest {
  mobile: number;
  otp: string;
  captcha: string;
}

interface UserData {
  token: string;
}
export interface SuccessOtpVerify {
  status: boolean;
  responseCode: number;
  userData?: UserData;
  userInfo?: UserInfo;
  message?: string;
}

export interface UserInfo {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  email_otp: number;
  password: any;
  status: boolean;
  whatsapp_notification_status: boolean;
  email_newsletter_status: boolean;
  distribution_type: string;
  user_type: string;
  mobile: string;
  mobile_otp: number;
  business_location: string;
  pan_number: string;
  aadhaar_number: string;
  credit_score: string;
  role_id: any;
  mobile_otp_time: string;
  email_otp_time: string;
  created_at: string;
  updated_at: string;
  profile_photo: string;
  account_holder_name: string;
  account_number: string;
  ifsc_code: string;
  esign_reference_id: string;
  document_id: string;
  docket_id: string;
  completed_steps: number;
}

export interface RpPhoneOtpVerifyResponse {
  statusCode: number;
  message: string;
  data: SuccessOtpVerify;
}

export interface RpPhoneResendOtpRequest {
  mobile: number;
}
export interface RpRefreshCaptchaRequest {
  mobile_no: number;
}

export interface RefreshCaptchaResponse {
  statusCode: number;
  message: string;
  data: {
    status: boolean;
    mobile: number;
    captcha_image: string;
  };
}

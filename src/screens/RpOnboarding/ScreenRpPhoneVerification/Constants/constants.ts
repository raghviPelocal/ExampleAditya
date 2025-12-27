export interface initialStatePhoneVerification {
  isLoading: boolean;
  otpData: OtpResponse | undefined;
  otpError: string;
  captchaImage: string | undefined;
}

export interface RpPhoneVerifyRequest {
  mobile: number;
  whatsapp_notification: boolean | undefined;
  access_from: string | undefined;
}

export interface OtpResponse {
  statusCode: number;
  message: string;
  data: {
    mobile: number;
    status: boolean;
    sms: string;
    captcha_image: string;
    responseCode?: number;
  };
}

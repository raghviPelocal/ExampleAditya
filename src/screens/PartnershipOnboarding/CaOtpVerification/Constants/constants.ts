export interface OtpVerificationRequest {
  mobile: number;
  otp: number;
  lead_id: number;
  ca_id: number;
}
  
  export interface OtpVerificationLeadData {
    id: number;
    mobile_no: string;
    email: string;
    [key: string]: any; // Expand as needed
  }
  
  export interface OtpVerificationResponse {
    statusCode: number;
    message: string;
    data: {
      status: boolean;
      responseCode: number;
      leadData: OtpVerificationLeadData;
    };
  }
  
  export interface InitialStateOtpVerification {
    isLoading: boolean;
    verificationData?: OtpVerificationResponse;
    error?: string;
  }

  export interface EmailOtpVerificationRequest {
    lead_id: number;
    email: string;
    otp: number;
    ca_id: number;
  }
  
  export interface EmailOtpVerificationResponse {
    statusCode: number;
    message: string;
    data: {
      status: boolean;
      [key: string]: any;
    };
  }
  
  export interface InitialStateEmailOtpVerification {
    isLoading: boolean;
    verificationData?: EmailOtpVerificationResponse;
    error?: string;
  }

  // resend mobile otp

  export interface ResendMobileOtpRequest {
    mobile: number;
  }
  
  export interface ResendMobileOtpResponse {
    statusCode: number;
    message: string;
    data: {
      status: boolean;
      mobile: number;
      response: {
        id: number;
        mobile_no: string;
        email: string | null;
        otp: number;
        [key: string]: any; // add more fields if needed
      }
    }
  }
  
  export interface InitialStateResendMobileOtp {
    isLoading: boolean;
    resendData?: ResendMobileOtpResponse;
    error?: string;
  }

  // Resend Email Otp
  export interface ResendEmailOtpRequest {
    lead_id: number;
    email: string;
  }
  
  export interface ResendEmailOtpResponse {
    statusCode: number;
    message: string;
    data: {
      status: boolean;
      email: string;
      response?: {
        // put relevant fields if needed
        [key: string]: any;
      }
    };
  }
  
  export interface InitialStateResendEmailOtp {
    isLoading: boolean;
    resendData?: ResendEmailOtpResponse;
    error?: string;
  }
  
  
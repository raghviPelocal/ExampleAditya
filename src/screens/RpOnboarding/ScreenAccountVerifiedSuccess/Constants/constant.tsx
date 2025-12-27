export interface AccountVerificationRequest {
  account_holder_name: string;
  account_number: string;
  ifsc_code: string;
}

export interface AccountVerificationResponse {
  statusCode: number;
  message: string;
  data: AccountVerificationData;
}

export interface AccountVerificationData {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  email_otp: number;
  password: string | null;
  status: boolean;
  whatsapp_notification_status: boolean;
  email_newsletter_status: boolean;
  distribution_type: string;
  user_type: string;
  mobile: string;
  mobile_otp: number | null;
  business_location: string;
  pan_number: string;
  aadhaar_number: string;
  credit_score: string;
  role_id: number;
  mobile_otp_time: string;
  email_otp_time: string;
  created_at: string;
  updated_at: string;
  profile_photo: string;
  account_holder_name: string;
  account_number: string;
  esign_reference_id: string | null;
  docket_id: string | null;
  document_id: string | null;
  esigned_doc_url: string | null;
  ifsc_code: string;
  completed_steps: number;
  dsa_token: string;
  dsa_app_id: number;
  abhfl_token: string | null;
  abhfl_session_id: string | null;
  abhfl_response: string | null;
  aadhaar_kyc_id: string | null;
  dsa_code: string | null;
  aadhaar_e_kyc_id: string;
  aadhaar_e_kyc_status: string;
  dsa_user_partner_code: string | null;
  dsa_user_login_id: string | null;
  dsa_user_type: string | null;
  employee_code: string | null;
  statusCode?: number;
  nameMatch?: number;
}
export interface AccountVerificationRequestFinal {
  account_holder_name: string;
  account_number: string;
  ifsc_code: string;
  request_id: string;
}

export interface AccountVerificationResponseFinal {
  statusCode: number;
  message: string;
  data: {
    status: boolean;
  };
}

export interface initialStateAccountVerification {
  isLoading: boolean;
  accountVerificationData: AccountVerificationResponse | undefined;
  accountVerificationError: string;
  isLoadingFinal: boolean;
  accountVerificationDataFinal: AccountVerificationResponseFinal | undefined;
  accountVerificationErrorFinal: string;
}

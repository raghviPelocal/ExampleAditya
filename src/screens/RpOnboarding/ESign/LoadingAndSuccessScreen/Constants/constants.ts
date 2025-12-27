export interface initialStateLoadingScreen {
  isLoadingGetUserInfo: boolean;
  dataGetGetUserInfo: ResponseGetUserInfo | undefined;
  errorGetGetUserInfo: string;
  isCratingAbhflUser: boolean;
  abhflUserData: CreateUserAbhflResponse | undefined;
  errorAbhflUserData: string;
  isLoadingGetUserInfoFinal: boolean;
  dataGetGetUserInfoFinal: ResponseGetUserInfo | undefined;
  errorGetGetUserInfoFinal: string;
}

export interface ResponseGetUserInfo {
  statusCode: number;
  message: string;
  data: Data;
}

export interface Data {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  email_otp: number;
  password: string;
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
  credit_score: number;
  role_id: number;
  mobile_otp_time: string;
  email_otp_time: string;
  created_at: string;
  updated_at: string;
  profile_photo: string;
  account_holder_name: string;
  account_number: string;
  esign_reference_id: string;
  docket_id: string;
  document_id: string;
  esigned_doc_url: string;
  ifsc_code: string;
  completed_steps: number;
  dsa_token: string;
  dsa_app_id: string;
  abhfl_token: string;
  abhfl_session_id: string;
  abhfl_response: string;
  aadhaar_kyc_id: string;
  dsa_code: string;
  aadhaar_e_kyc_id: string;
  aadhaar_e_kyc_status: string;
  dsa_user_partner_code: string;
  dsa_user_login_id: string;
  dsa_user_type: string;
}

export interface RequestGetUserInfo {
  id: number;
}

export interface CreateUserAbhflResponse {
  message: string;
  tempUser: {
    _id: string;
  };
}
export interface abhflUserRequest {
  email: string;
  first_name: string;
  last_name: string;
  role: string;
}
// const payload = {
//   email: `${data?.mobile}@abhfl.com` ?? '',
//   first_name: data?.firstname ?? '',
//   last_name: data?.lastname ?? '',
//   role: Config.roleId ?? '',
// }

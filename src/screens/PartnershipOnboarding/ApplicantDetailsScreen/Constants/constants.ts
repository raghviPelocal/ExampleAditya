export interface MobileVerificationResponse {
  statusCode: number;
  message: string;
  data: {
    mobile: number;
    status: boolean;
    response: {
      id: number;
      mobile_no: string;
      otp: number;
      status: string;
      created_at: string;
      updated_at: string;
      [key: string]: any;
    };
  };
}

export type CaRow = {
  id: number;
  name?: string | null;
  mobile_no?: string | null;
  email?: string | null;
  pan_number?: string | null;
  lead_id?: number | null;
  dob?: string | null;
  gender?: string | null;
  relationship_to_pa?: string | null;
  digipin?: string | null;
  pincode?: string | null;
  state?: string | null;
  status?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  is_deleted?: boolean | null;
  otp?: number | null;
  mobile_otp_time?: string | null;
  email_otp?: number | null;
  email_otp_time?: string | null;
};

export type CoApplicantForm = {
  name: string;
  mobile: string;
  email: string;
  pan: string;
  dob: string;
  gender: string;
  relationship: string;
  digipin: string;
  pincode: string;
  state: string;
  tnc?: boolean;
};

export interface InitialStateMobileVerification {
  isLoading: boolean;
  verificationData?: MobileVerificationResponse | undefined;
  error?: string;
  activeCaId: number | null;
  byId: Record<number, CaRow>;
}

export interface SendOtpRequest {
  mobile: number;
  lead_id: number;
}

// Email Verification
export interface InitialStateEmailVerification {
  isLoading: boolean;
  verificationData: EmailVerificationResponse | undefined;
  error: string;
}

export interface SendEmailOtpRequest {
  email: string;
  lead_id: number;
  ca_id: number;
}

export interface EmailVerificationResponse {
  statusCode: number;
  message: string;
  data: {
    email: string;
    status: boolean;
    response: {
      account_name: string | null;
      address: string | null;
      branch_code: string | null;
      branch_name: string | null;
      cibil_score: string | null;
      city: string | null;
      completed_steps: number;
      created_at: string;
      crm_message: string | null;
      crm_status: string | null;
      disbursement_date: string | null;
      diy: any;
      email: string | null;
      email_otp: number;
      email_otp_time: number;
      emi_amount: string;
      employment_type: string | null;
      first_name: string | null;
      id: number;
      is_deleted: boolean;
      itr_order_id: string | null;
      itr_order_status: string | null;
      last_name: string | null;
      loan_amount: string;
      mobile_no: string | null;
      mobile_otp_time: string | null;
      monthly_obligation: string;
      monthly_salary: string;
      otp: number;
      pan_number: string | null;
      partner_code: string | null;
      payment: string;
      pincode: number | null;
      product: number | null;
      proprty_identified: boolean;
      rate_of_interest: string | null;
      rm_code: string | null;
      rm_name: string | null;
      salesforce_decoded_lead_id: string | null;
      salesforce_lead_id: string | null;
      source: string | null;
      state: string | null;
      status: string | null;
      sub_source: string | null;
      sub_varient: number | null;
      tenure: string;
      updated_at: string;
      user_login_id: string | null;
      varient: number | null;
    };
    sms: {
      data: any;
      message: string;
      status: string;
    };
  };
}
// verify pan number

export interface VerifyPanCardDetailsRequest {
    leadId: number;
    ca_id: number;
    firstName: string;
    panNumber: string;
}

export interface VerifyPanCardDetailsResponse {
    statusCode: number;
    message: string;
    data: any; // Adjust to your actual response structure
}

export interface InitialStateVerifyPanCardDetails {
    isLoading: boolean;
    verificationData?: VerifyPanCardDetailsResponse;
    error?: string;
}



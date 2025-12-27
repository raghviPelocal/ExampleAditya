export interface initialStateLeadDetails {
  isLoadingLeadDetails: boolean;
  leadDetailsData: LeadDetailsResponse | undefined;
  leadDetailsError: string;
}

export interface LeadDetailsResponse {
  statusCode: number;
  message: string;
  data: Data;
}

interface Data {
  id: number;
  first_name: string;
  last_name: string;
  mobile_no: string;
  otp: null | string;
  mobile_otp_time: null | string;
  email: string;
  email_otp: null | string;
  email_otp_time: null | string;
  pan_number: null | string;
  product: Product;
  varient: Variant;
  sub_varient: SubVariant;
  pincode: number;
  city: string;
  disbursement_date: string;
  proprty_identified: boolean;
  loan_amount: string;
  employment_type: string;
  monthly_salary: string;
  monthly_obligation: string;
  cibil_score: null | number;
  payment: string;
  status: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
  completed_steps: number;
  address: null | string;
  itr_order_id: null | string;
  itr_order_status: null | string;
  salesforce_lead_id: null | string;
  emi_amount: string;
  rate_of_interest: string;
  tenure: string;
  branch_name: string;
  branch_code: string;
  rm_name: string;
  rm_code: string;
  diy: boolean;
  source: string;
  sub_source: string;
  salesforce_decoded_lead_id: string;
  account_name: null | string;
}

interface Product {
  id: number;
  code: string;
  product_name: string;
}

interface Variant {
  id: number;
  code: string;
  varient_name: string;
}

interface SubVariant {
  id: number;
  code: null | string;
  sub_varient_name: string;
  push_to: string;
}

export interface LeadDetailsRequest {
  leadId: number;
}

export interface initialStateRpAadharDetails {
  isLoadingSendAadharOtp: boolean;
  responseSendAadharOtp: SendAadharOtpResponse | undefined;
  errorSendAadharOtp: string;
  ///////
  isLoadingVerifyOtp: boolean;
  responseVerifyAadharOtp: VerifyAadharOtpResponse | undefined;
  errorVerifyAadharOtp: string;
  //
  isLoadingInitiateAadhar: boolean;
  responseInitiateAadhar: InitiateAadharResponse | undefined;
  errorAadharInitiate: string;
  //
  isKycStatusLoading: boolean;
  responseKycStatus: KycStatusResponse | undefined;
  errorKycStatus: string;
}

export interface InitiateAadharResponse {
  statusCode: number;
  message: string;
  data: string;
}

// send aadhar otp
export interface SendAadharOtpRequest {
  aadhaarNo: string;
}

export interface SendAadharOtpResponse {
  statusCode: number;
  message: string;
  data: SendAadharOtpData;
}

export interface SendAadharOtpData {
  aadharNo: string;
  statusCode: number;
  requestId: string;
}

// verify aadhar otp

export interface VerifyAadharOtpRequest {
  aadhaarNo: string;
  requestId: string;
  otp: string;
}

export interface VerifyAadharOtpResponse {
  statusCode: number;
  message: string;
  data: VerifyAadharOtpData;
}

export interface VerifyAadharOtpData {
  statusCode: number;
  aadhaarNumber: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
}

export interface KycStatusResponse {
  statusCode: number;
  message: string;
  data: KycStatusData;
}

export interface KycStatusData {
  ekyc_id: string;
  ekyc_status: string;
  aadhaarNumber: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
  splitAddress: SplitAddress;
  completed_steps: number;
  statusCode: number;
}

export interface SplitAddress {
  houseNumber: string;
  street: string;
  landmark: string;
  subdistrict: any;
  district: string;
  vtcName: string;
  location: any;
  postOffice: string;
  state: string;
  country: string;
  pincode: string;
}

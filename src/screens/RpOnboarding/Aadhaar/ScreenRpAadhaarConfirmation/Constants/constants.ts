export interface initialStateRpAadharConfirmation {
  isLoadingSendAadharConfirmation: boolean;
  responseSendAadharConfirmation: rpInfoResponse | undefined;
  errorSendAadharConfirmation: string;
}

export interface rpInfoResponse {
  statusCode: number;
  message: string;
  data: {
    userInfo: UserInfo;
    dsaInfo: DsaInfo;
    abhflInfo: AbhflInfo;
    bankInfo: BankInfo;
    aadhaarInfo: AadhaarInfo;
    panInfo: PanInfo;
  };
}

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  status: boolean;
  whatsAppNotificationStatus: boolean;
  emailNewsletterStatus: boolean;
  distributionType: string;
  userType: string;
  mobileNo: string;
  businessLocation: string;
  roleid: number;
  profilePhoto: string;
  completedSteps: number;
}

export interface DsaInfo {
  dsaToken: string;
  dsaAppId: number;
  dsaCode: string | null;
  dsaUserPartnerCode: string | null;
  dsaUserLoginId: string | null;
  dsaUserType: string | null;
}

export interface AbhflInfo {
  abhflToken: string | null;
  abhflResponse: string | null;
  abhflSessionId: string | null;
}

export interface BankInfo {
  accountName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
}

export interface AadhaarInfo {
  aadhaarNo: string;
  aadhaarName: string;
  dob: string;
  gender: string;
  address: string;
}

export interface PanInfo {
  panNumner: string;
  name: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  dob: string;
}

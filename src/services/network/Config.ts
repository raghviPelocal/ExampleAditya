import {Platform} from 'react-native';
import Config from 'react-native-config';

const IOS_URL = '';
const ANDROID_URL = '``';
const APP_URL = Platform.OS === 'ios' ? IOS_URL : ANDROID_URL;
const BASE_URL = Config.BASE_URL;
const BASE_URL_ADITYA_BIRLA = Config.BASE_URL_ADITYA_BIRLA;

export const Configs = {
  appUrl: APP_URL,
  auth: {
    getDashboardData: `${BASE_URL}/auth/getpermissionlist`,
    getCarouselData: `${BASE_URL}/admin/carousels/list-user-carousels`,
    getStoryData: `${BASE_URL}/admin/stories/getuserstories`,
    viewedStory: `${BASE_URL}/admin/stories/view`,
  },
  login: {
    getToken: Config.TOKEN_URL,
    getDashboardDate: `${BASE_URL}/auth/getsinginToken`,
  },
  rpOnboarding: {
    mobile: {
      sendOtp: `${BASE_URL}/mobile/send-otp-dsa`,
      resendOtp: `${BASE_URL}/mobile/resend-otp`,
      verifyOtp: `${BASE_URL}/auth/verify-otp-dsa`,
      refreshCaptcha: `${BASE_URL}/mobile/refresh_capcha-dsa`,
      changeRpJourney: `${BASE_URL}/business-location/change-rp-journey`
    },
    BankVerification: {
      verifyBank: `${BASE_URL}/bank/bank-verification`,
    },
    email: {
      sendOtp: `${BASE_URL}/email/email-otp`,
      verifyOtp: `${BASE_URL}/email/verify-email-otp`,
      resendOtp: `${BASE_URL}/email/resend-email-otp`,
    },
    pan: {
      getPanDetails: `${BASE_URL}/pan/card-details`,
      getPanDuplication: `${BASE_URL}/pan/dedupe`,
    },
    aadhar: {
      initiateAadhar: `${BASE_URL}/aadhaar/initiate-e-kyc`,
      sendOtp: `${BASE_URL}/aadhaar/generate-otp-from-karza`,
      verifyOtp: `${BASE_URL}/aadhaar/get-card-details-from-karza`,
      getKycStatus: `${BASE_URL}/aadhaar/e-kyc-status`,
    },
    selfie: {
      uploadSelfie: `${BASE_URL}/file-upload`,
    },
    businessLocation: {
      postBusinessLocation: `${BASE_URL}/business-location`,
      getBusinessLocationList: `${BASE_URL}/business-location/list`,
    },
    distributionType: {
      postDistributionType: `${BASE_URL}/distribution-type`,
    },
    accountVerification: {
      postAccountVerification: `${BASE_URL}/bank/bank-verification`,
      postAccountVerificationFinal: `${BASE_URL}/bank/verificationstatus`,
    },
    creditScore: {
      getCreditScore: `${BASE_URL}/cibil/getscore`,
    },
    eSign: {
      getSignedPdf: `${BASE_URL}/e-sign/getesignpdf`,
      getSignedDoc: `${BASE_URL}/e-sign/getsigneddoc`,
      getDocketInfo: `${BASE_URL}/e-sign/getdocketinfo`,
      //old
      requestStampPaper: `${BASE_URL}/e-sign/requeststamppaper`,
      getStampPaper: `${BASE_URL}/e-sign/getstamppaper`,
      reTriggerPayment: `${BASE_URL}/e-sign/retriggerpaymentlink`,
    },
    questionnaire: {
      captureAnswer: `${BASE_URL_ADITYA_BIRLA}/api/v1/user-question/capture-answer`,
    },    
    rpInfo: {
      rpInfo: `${BASE_URL}/referral-partner/rp-info`,
    },
  },
  partnershipOnboard: {
    mobile:{
      sendOtp: `${BASE_URL}/partner-ship/mobile/send-otp`,
      resendOtp: `${BASE_URL}/partner-ship/mobile/resend-otp`,
      verifyOtp: `${BASE_URL}/partner-ship/mobile/verify-otp`,
    },
    email:{
      sendOtp: `${BASE_URL}/partner-ship/send-email-otp`,
      resendOtp: `${BASE_URL}/partner-ship/resend-email-otp`,
      verifyOtp: `${BASE_URL}/partner-ship/verify-email-otp`,
    }
  },

  user: {
    getUserId: `${BASE_URL}/user/`,
    getUserIdFinal: `${BASE_URL}/user/generatedsacode`,
    createUserAbhfl: `${BASE_URL_ADITYA_BIRLA}/api/user/createUser`,
    // 'https://finversedev.adityabirlacapital.com/api/user/createUser',
  },
  newLead: {
    productList: `${BASE_URL}/lead/product-list`,
    variantList: `${BASE_URL}/lead/varient-list`,
    subVariantList: `${BASE_URL}/lead/subverient-list`,
    createLead: `${BASE_URL}/lead/create-lead/`,
    leadListing: `${BASE_URL}/lead/my-leads`,
    filterLeadListing: `${BASE_URL}/lead/all-leads`,
    leadStatus: `${BASE_URL}/lead/status-list`,
    leadpush: `${BASE_URL}/check-eligibility/leadpush`,
    updateleadstatus: `${BASE_URL}/check-eligibility/updateleadstatus`,
    leadCount: `${BASE_URL}/lead/getleadcount`,
    leadBranch: `${BASE_URL}/lead/fetch-branch`,
    fetchSM: `${BASE_URL}/lead/fetch-sm`,
    userData: `${BASE_URL_ADITYA_BIRLA}/api/user/getUserInfoByEmailId`,
    leadDetails: `${BASE_URL}/lead/lead`,
    losSync: `${BASE_URL}/lead/crm-lead-sync`,
  },
  checkEligibility: {
    mobile: {
      sendOtp: `${BASE_URL}/check-eligibility/mobile/send-otp`,
      resendOtp: `${BASE_URL}/check-eligibility/mobile/resend-otp`,
      verifyOtp: `${BASE_URL}/check-eligibility/mobile/verify-otp`,
    },
    slider: {
      reqLoanAmount: `${BASE_URL}/check-eligibility/loan-amount`,
      monthlySalary: `${BASE_URL}/check-eligibility/monthly-salary`,
      monthlyObligation: `${BASE_URL}/check-eligibility/monthly-obligation`,
    },
    cibilScore: {
      fetchCibil: `${BASE_URL}/check-eligibility/cibil-score`,
    },
    employmentType: {
      postEmploymentType: `${BASE_URL}/check-eligibility/employment-type`,
    },
    pan: {
      panDetails: `${BASE_URL}/check-eligibility/pan-card-details`,
    },
    address: {
      fetchAddress: `${BASE_URL}/check-eligibility/fetch-address`,
      saveAddress: `${BASE_URL}/check-eligibility/save-address`,
    },
    email: {
      sendOtp: `${BASE_URL}/check-eligibility/send-email-otp`,
      verifyOtp: `${BASE_URL}/check-eligibility/verify-email-otp`,
      resendOtp: `${BASE_URL}/check-eligibility/resend-email-otp`,
    },
    itrDetail: {
      getItrDetails: `${BASE_URL}/check-eligibility/get-itr-details`,
    },
    preSanctionLetter: {
      getPreSanctionLetter: `${BASE_URL}/check-eligibility/pre-sanction-letter`,
    },
    paymentGateway: {
      getPaymentLink: `${BASE_URL}/check-eligibility/generate-payment-link`,
      paymentStatus: `${BASE_URL}/check-eligibility/getpaymentstatus`,
      sendPaymentLink: `${BASE_URL}/check-eligibility/sendpaymentlink`,
    },
  },
};

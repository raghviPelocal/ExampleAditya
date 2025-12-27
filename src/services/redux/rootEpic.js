import {
  getKycStatus,
  sendAdhaarInitiate,
  sendAdhaarOtp,
  verifyAdhaarOtp,
  //verifyAdhaarOtp,
} from '@screens/RpOnboarding/Aadhaar/ScreenRpAadharDetails/Redux/epicRpAadharDetails';
import {epicLeadProductList} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicLeadProductList';
import {epicSubVariantList} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicLeadSubVariantList';
import {epicVariantList} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicLeadVariantList';
import {
  epicFetchBusinessLocation,
  epicPostBusinessLocation,
  epicFetchSM
} from '@screens/RpOnboarding/ScreenBusinessLocation/Redux/epicRpBusinessLocation';
import {epicPostDistributionType} from '@screens/RpOnboarding/ScreenDistributionType/Redux/epicRpDistributionType';
import {
  epicFetchPanDuplication,
  epicFetchRpPanDetails,
} from '@screens/RpOnboarding/ScreenPanDetails/Redux/epicRpPanDetails';
import {
  epicResendEmailOtp,
  epicVerifyRpEmailOtp,
} from '@screens/RpOnboarding/ScreenRpEmailOtp/Redux/epicRpEmailOtp';
import {epicFetchRpEmailOtp} from '@screens/RpOnboarding/ScreenRpEmailVerification/Redux/epicRpEmailVerification';
import {
  epicRefreshCaptcha,
  epicResendOtp,
  epicVerifyRpPhoneOtp,
} from '@screens/RpOnboarding/ScreenRpPhoneOtp/Redux/epicRpPhoneOtp';
import {epicFetchOtp} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Redux/epicPhoneVerification';
import {epicUploadSelfie} from '@screens/RpOnboarding/ScreenUploadSelfie/Redux/epicUploadSelfie';
import {epicCreateLead} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicCreateLead';
import {
  epicPostAccountVerification,
  epicPostAccountVerificationFinal,
} from '@screens/RpOnboarding/ScreenAccountVerifiedSuccess/Redux/epicRpAccountVerification';
import {epicLeadList} from '@screens/LeadGeneration/ScreenLeadListing/Redux/epicLeadListing';
import {epicFetchCEOtp} from '@screens/CheckEligibility/MobileScreen/Redux/epicCEPhoneVerification';
import {
  epicResendCEOtp,
  epicVerifyCEPhoneOtp,
} from '@screens/CheckEligibility/OTPScreen/Redux/epicCEPhoneOtp';
import {epicCreditScore} from '@screens/RpOnboarding/ScreenCreditScore/Redux/epicRpCreditScore';
import {epicLeadFilter} from '@screens/LeadGeneration/ScreenLeadListing/Redux/epicLeadFilter';
import {epicPostCEReqLoanAmount} from '@screens/CheckEligibility/ScreenReqLoanAmount/Redux/epicCEReqLoanAmount';
import {
  epicFetchCECibilScore,
  epicFetchItrDetails,
} from '@screens/CheckEligibility/ScreenCeFetchCibil/Redux/epicCeFetchCibil';
import {epicLeadStatus} from '@screens/LeadGeneration/ScreenLeadListing/Redux/epicLeadStatus';
import {epicPostBankVerification} from '@screens/RpOnboarding/ScreenBankAccountVerification/Redux/epicBankVerification';
import {
  epicDashboardData,
  epicLogin,
  epicToken,
} from '@screens/Auth/ScreenSignIn/Redux/epicLogin';
import {epicPostEmploymentType} from '@screens/CheckEligibility/ScreenEmploymentType/Redux/epicEmploymentType';
import {epicPostCENetMonthSalary} from '@screens/CheckEligibility/ScreenNetMonthSalary/Redux/epicCENetMonthSalary';
import {epicPostCEMonthlyObligation} from '@screens/CheckEligibility/ScreenMonthlyObligation/Redux/epicCEMonthlyObligation';
import {epicFetchCePanDetails} from '@screens/CheckEligibility/ScreenCePanConfirmation/Redux/epicCePanDetails';
import {
  epicFetchAddress,
  epicPostAddress,
} from '@screens/CheckEligibility/ScreenPinCode/Redux/epicPinCode';
import {epicGetSignedPdf} from '@screens/RpOnboarding/ESign/EsignHome/Redux/epicEsignHome';
import {epicGetSignedDocument} from '@screens/RpOnboarding/ESign/PDFViewer/Redux/epicPDFViewer';
import {epicGetDocketInfo} from '@screens/RpOnboarding/ESign/SignedDocScreen/Redux/epicDocketInfo';
import {
  epicCreateAbhflUser,
  epicGetUserInfo,
  epicGetUserInfoFinal,
} from '@screens/RpOnboarding/ESign/LoadingAndSuccessScreen/Redux/epicLoadingScreen';
import {
  epicLeadStatusLosSync,
  epicLeadStatusSync,
  epicLeadStatusUpdate,
} from '@screens/LeadGeneration/ScreenLeadListing/Redux/epicLeadUpdateSync';
import {epicFetchCEEmailOtp} from '@screens/CheckEligibility/CheckEligibilityEmailVerification/Redux/epicCEEmailVerification';
import {
  epicResendCEEmailOtp,
  epicVerifyCEEmailOtp,
} from '@screens/CheckEligibility/EmailOtpScreen/Redux/epicCEEmailOtp';
import {epicFetchPreSanctionLetter} from '@screens/CheckEligibility/ScreenPreSanctionLetter/Redux/epicPreSanctionLetter';
import {
  epicGetCarousel,
  epicGetDashboard,
  epicGetLeadCount,
  epicGetStories,
  epicGetViewStories,
} from '@screens/HomeScreen/Redux/epicGetLeadCount';
import {
  epicGetPaymentLink,
  epicGetPaymentStatus,
  epicSendPaymentStatus,
} from '@screens/CheckEligibility/ScreenSendPaymentLink/Redux/epicPaymentLink';
import {
  epicLeadBranchList,
  epicUserData,
} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicLeadBranchList';
import {epicLeadRMNameList} from '@screens/LeadGeneration/ScreenNewLead/Redux/epicLeadRMNameList';
import {epicLeadDetails} from '@screens/LeadGeneration/ScreenLeadDetails/Redux/epicLeadDetails';
import {sendAadharConfirmationEpic} from '@screens/RpOnboarding/Aadhaar/ScreenRpAadhaarConfirmation/Redux/epicAadharConfirmation';
import { epicFetchMobileOtp } from '@screens/PartnershipOnboarding/IdentityVerification/Redux/epicMobileVerification';
import { epicFetchEmailOtp } from '@screens/PartnershipOnboarding/IdentityVerification/Redux/epicEmailVerification';
import { epicMobileOtpVerification } from '@screens/PartnershipOnboarding/OtpVerification/Redux/epicMobileOtpVerification';
import { epicEmailOtpVerification } from '@screens/PartnershipOnboarding/OtpVerification/Redux/epicEmailOtpVerification';
import { epicResendMobileOtp } from '@screens/PartnershipOnboarding/OtpVerification/Redux/epicResendMobileOtp';
import { epicEmailResendOtp } from '@screens/PartnershipOnboarding/OtpVerification/Redux/epicEmailResendOtp';
import { epicVerifyPanCardDetails } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/epicVerifyPanCardDetails';
import { epicVerifyPincodeDetails } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/epicVerifyPincodeDetails';
import { epicUpdateLead } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/epicUpdateLead';
import { epicCaFetchMobileOtp } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaMobileVerification';
import { epicCaFetchEmailOtp } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaEmailVerification';
import { epicCaMobileOtpVerification } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/epicCaMobileOtpVerification';
import { epicCaEmailOtpVerification } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/epicCaEmailOtpVerification';
import { epicCaResendMobileOtp } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/epicCaResendMobileOtp';
import { epicCaEmailResendOtp } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/epicCaEmailResendOtp';
import { epicCaVerifyPanCardDetails } from '@screens/PartnershipOnboarding/CoApplicantVerificationScreen/Redux/epicCaVerifyPanCardDetails';
import { epicCaAddUpdateDetails } from '@screens/PartnershipOnboarding/CoApplicantVerificationScreen/Redux/epicCaAddUpdateDetails';
import { epicCaApplicantsInfo } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaApplicantsInfo';
import { epicCaApplicantProfile } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaApplicantProfile';
import { epicCaInitiateOffer } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaInitiateOffer';
import { epicCaGetOfferDetails } from '@screens/PartnershipOnboarding/CheckOffer/Redux/epicCaGetOfferDetails';
import { epicCaGetOffer1Rejected } from '@screens/PartnershipOnboarding/CheckOffer/Redux/epicCaGetOffer1Rejected';
import { epicCaGetOffer2Rejected } from '@screens/PartnershipOnboarding/CheckOffer/Redux/epicCaGetOffer2Rejected';
import { epicCaGetOffer1Accepted } from '@screens/PartnershipOnboarding/CheckOffer/Redux/epicCaGetOffer1Accepted';
import { epicCaGetOffer2Accepted } from '@screens/PartnershipOnboarding/CheckOffer/Redux/epicCaGetOffer2Accepted';
import { epicFinboxInitiateBank } from '@screens/PartnershipOnboarding/BankingInformation/Redux/epicFinboxInitiateBank';
import { epicCaApplicantBankList } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/epicCaApplicantBankList';




const {combineEpics} = require('redux-observable');

const epics = [
  epicFetchOtp,
  epicFetchRpEmailOtp,
  epicVerifyRpPhoneOtp,
  epicResendOtp,
  epicFetchRpPanDetails,
  epicUploadSelfie,
  epicVerifyRpEmailOtp,
  epicResendEmailOtp,
  sendAdhaarOtp,
  verifyAdhaarOtp,
  epicPostBusinessLocation,
  epicLeadProductList,
  epicSubVariantList,
  epicVariantList,
  epicFetchBusinessLocation,
  epicFetchSM,
  epicPostDistributionType,
  epicCreateLead,
  epicPostAccountVerification,
  epicLeadList,
  epicFetchCEOtp,
  epicVerifyCEPhoneOtp,
  epicResendCEOtp,
  epicCreditScore,
  epicLeadFilter,
  epicPostCEReqLoanAmount,
  epicFetchCECibilScore,
  epicLeadStatus,
  epicPostBankVerification,
  epicLogin,
  epicPostEmploymentType,
  epicPostCENetMonthSalary,
  epicPostCEMonthlyObligation,
  epicFetchCePanDetails,
  epicFetchAddress,
  epicPostAddress,
  epicToken,
  epicGetSignedPdf,
  epicGetSignedDocument,
  epicGetDocketInfo,
  epicGetUserInfo,
  epicLeadStatusSync,
  epicLeadStatusUpdate,
  epicFetchCEEmailOtp,
  epicVerifyCEEmailOtp,
  epicResendCEEmailOtp,
  epicFetchItrDetails,
  epicDashboardData,
  epicFetchPreSanctionLetter,
  epicGetLeadCount,
  epicPostAccountVerificationFinal,
  epicGetPaymentLink,
  epicGetPaymentStatus,
  epicSendPaymentStatus,
  epicGetDashboard,
  epicCreateAbhflUser,
  epicGetCarousel,
  epicGetStories,
  epicGetViewStories,
  epicLeadBranchList,
  epicLeadRMNameList,
  epicRefreshCaptcha,
  epicUserData,
  sendAdhaarInitiate,
  epicGetUserInfoFinal,
  epicLeadDetails,
  epicLeadStatusLosSync,
  getKycStatus,
  sendAadharConfirmationEpic,
  epicFetchPanDuplication,
  epicFetchMobileOtp,
  epicFetchEmailOtp,
  epicMobileOtpVerification,
  epicEmailOtpVerification,
  epicResendMobileOtp,
  epicEmailResendOtp,
  epicVerifyPanCardDetails,
  epicVerifyPincodeDetails,
  epicUpdateLead,
  epicCaFetchMobileOtp,
  epicCaFetchEmailOtp,
  epicCaMobileOtpVerification,
  epicCaEmailOtpVerification,
  epicCaResendMobileOtp,
  epicCaEmailResendOtp,
  epicCaVerifyPanCardDetails,
  epicCaAddUpdateDetails,
  epicCaApplicantsInfo,
  epicCaApplicantProfile,
  epicCaInitiateOffer,
  epicCaGetOfferDetails,
  epicCaGetOffer1Rejected,
  epicCaGetOffer2Rejected,
  epicCaGetOffer1Accepted,
  epicCaGetOffer2Accepted,
  epicFinboxInitiateBank,
  epicCaApplicantBankList
];

export const rootEpic = combineEpics(...epics);

const {combineReducers} = require('@reduxjs/toolkit');
import {reducerEx} from '@screens/HomeScreen/reduxEx/slice';
import {reducerPhoneVerification} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Redux/slicePhoneVerification';
import {reducerRpEmailVerification} from '@screens/RpOnboarding/ScreenRpEmailVerification/Redux/sliceRpEmailVerification';
import {reducerRpPhoneOtp} from '@screens/RpOnboarding/ScreenRpPhoneOtp/Redux/sliceRpPhoneOtp';
import {reducerRpPanDetails} from '@screens/RpOnboarding/ScreenPanDetails/Redux/sliceRpPanDetails';
import {reducerUploadSelfie} from '@screens/RpOnboarding/ScreenUploadSelfie/Redux/sliceUploadSelfie';
import {reducerRpEmailOtp} from '@screens/RpOnboarding/ScreenRpEmailOtp/Redux/sliceRpEmailOtp';
import {reducerRpAdhaarDetails} from '@screens/RpOnboarding/Aadhaar/ScreenRpAadharDetails/Redux/sliceRpAadharDetails';
import {reducerRpBusinessLocation} from '@screens/RpOnboarding/ScreenBusinessLocation/Redux/sliceRpBusinessLocation';
import {reducerLeadProduct} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadProductList';
import {reducerSubVariant} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadSubVariantList';
import {reducerVariant} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadVariantList';
import {reducerRpDistributionType} from '@screens/RpOnboarding/ScreenDistributionType/Redux/sliceRpDistributionType';
import {reducerCreateLead} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceCreateLead';
import {reducerAccountVerification} from '@screens/RpOnboarding/ScreenAccountVerifiedSuccess/Redux/sliceRpAccountVerification';
import {reducerLeadListing} from '@screens/LeadGeneration/ScreenLeadListing/Redux/sliceLeadListing';
import {reducerCEPhoneVerification} from '@screens/CheckEligibility/MobileScreen/Redux/sliceCEPhoneVerification';
import {reducerCEPhoneOtp} from '@screens/CheckEligibility/OTPScreen/Redux/sliceCEPhoneOtp';
import {reducerRpCreditScore} from '@screens/RpOnboarding/ScreenCreditScore/Redux/sliceRpCreditScore';
import {reducerLeadFilterData} from '@screens/LeadGeneration/ScreenLeadListing/Redux/sliceLeadFilter';
import {reducerCEReqLoanAmount} from '@screens/CheckEligibility/ScreenReqLoanAmount/Redux/sliceCEReqLoanAmount';
import {reducerCECibilScore} from '@screens/CheckEligibility/ScreenCeFetchCibil/Redux/sliceCeFetchCibil';
import {reducerLeadStatus} from '@screens/LeadGeneration/ScreenLeadListing/Redux/sliceLeadStatus';
import {reducerRpBankVerification} from '@screens/RpOnboarding/ScreenBankAccountVerification/Redux/sliceBankVerification';
import {reducerLogin} from '@screens/Auth/ScreenSignIn/Redux/sliceLogin';
import {reducerEmploymentType} from '@screens/CheckEligibility/ScreenEmploymentType/Redux/sliceEmploymentType';
import {reducerCENetMonthSalary} from '@screens/CheckEligibility/ScreenNetMonthSalary/Redux/sliceCENetMonthSalary';
import {reducerCEMonthlyObligation} from '@screens/CheckEligibility/ScreenMonthlyObligation/Redux/sliceCEMonthlyObligation';
import {reducerCePanDetails} from '@screens/CheckEligibility/ScreenCePanConfirmation/Redux/sliceCePanDetails';
import {reducerCEPinCode} from '@screens/CheckEligibility/ScreenPinCode/Redux/slicePinCode';
import {reducerEsignHome} from '@screens/RpOnboarding/ESign/EsignHome/Redux/sliceEsignHome';
import {reducerPDFViewer} from '@screens/RpOnboarding/ESign/PDFViewer/Redux/slicePDFViewer';
import {reducerSignedDocScreen} from '@screens/RpOnboarding/ESign/SignedDocScreen/Redux/sliceDocketInfo';
import {reducerLoadingScreen} from '@screens/RpOnboarding/ESign/LoadingAndSuccessScreen/Redux/sliceLoadingScreen';
import {reducerLeadUpdateSync} from '@screens/LeadGeneration/ScreenLeadListing/Redux/sliceLeadUpdateSync';
import {reducerCEEmailVerification} from '@screens/CheckEligibility/CheckEligibilityEmailVerification/Redux/sliceCEEmailVerification';
import {reducerCEEmailOtp} from '@screens/CheckEligibility/EmailOtpScreen/Redux/sliceCEEmailOtp';
import {reducerPreSanctionLetter} from '@screens/CheckEligibility/ScreenPreSanctionLetter/Redux/slicePreSanctionLetter';
import {reducerGetLeadCount} from '@screens/HomeScreen/Redux/sliceGetLeadCount';
import {reducerPaymentGateway} from '@screens/CheckEligibility/ScreenSendPaymentLink/Redux/slicepaymentLink';
import {reducerLeadBranch} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadBranchList';
import {reducerLeadRMName} from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadRMNameList';
import {reducerLeadDetails} from '@screens/LeadGeneration/ScreenLeadDetails/Redux/sliceLeadDetails';
import {reducerRpAadharConfirmation} from '@screens/RpOnboarding/Aadhaar/ScreenRpAadhaarConfirmation/Redux/sliceAadharConfirmation';
import { reducerCustomerList } from '@screens/PartnershipOnboarding/CustomerList/Redux/sliceCustomerList';
import { reducerMobileVerification } from '@screens/PartnershipOnboarding/IdentityVerification/Redux/sliceMobileVerification';
import { reducerLeadForm } from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadForm';
import { reducerEmailVerification } from '@screens/PartnershipOnboarding/IdentityVerification/Redux/sliceEmailVerification';
import { reducerMobileOtpVerification } from '@screens/PartnershipOnboarding/OtpVerification/Redux/sliceMobileOtpVerification';
import { reducerEmailOtpVerification } from '@screens/PartnershipOnboarding/OtpVerification/Redux/sliceEmailOtpVerification';
import { reducerResendMobileOtp } from '@screens/PartnershipOnboarding/OtpVerification/Redux/sliceResendMobileOtp';
import { reducerResendEmailOtp } from '@screens/PartnershipOnboarding/OtpVerification/Redux/sliceResendEmailOtp';
import { reducerVerifyPanCardDetails } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/sliceVerifyPanCardDetails';
import { reducerVerifyPincodeDetails } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/sliceVerifyPincodeDetails';
import { reducerUpdateLead } from '@screens/PartnershipOnboarding/CheckEligibility/Redux/sliceUpdateLeadRequest';
import { reducerLeadDraft } from '@screens/LeadGeneration/ScreenNewLead/Redux/sliceLeadDraft';
import { reducerCaMobileVerification } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaMobileVerification';
import { reducerCaEmailVerification } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaEmailVerification';
import { reducerCaMobileOtpVerification } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/sliceCaMobileOtpVerification';
import { reducerCaEmailOtpVerification } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/sliceCaEmailOtpVerification';
import { reducerCaResendMobileOtp } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/sliceCaResendMobileOtp';
import { reducerCaResendEmailOtp } from '@screens/PartnershipOnboarding/CaOtpVerification/Redux/sliceCaResendEmailOtp';
import { reducerCoApplicantForm } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCoApplicantForm';
import { reducerCaVerifyPanCardDetails } from '@screens/PartnershipOnboarding/CoApplicantVerificationScreen/Redux/sliceCaVerifyPanCardDetails';
import { reducerCaAddUpdateDetails } from '@screens/PartnershipOnboarding/CoApplicantVerificationScreen/Redux/sliceCaAddUpdateDetails';
import { reducerCaApplicantsInfo } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaApplicantsInfo';
import { reducerCaApplicantProfile } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaApplicantProfile';
import { reducerCaInitiateOffer } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaInitiateOffer';
import { reducerCaGetOfferDetails } from '@screens/PartnershipOnboarding/CheckOffer/Redux/sliceCaGetOfferDetails';
import { reducerCaGetOffer1Rejected } from '@screens/PartnershipOnboarding/CheckOffer/Redux/sliceCaGetOffer1Rejected';
import { reducerCaGetOffer2Rejected } from '@screens/PartnershipOnboarding/CheckOffer/Redux/sliceCaGetOffer2Rejected';
import { reducerCaGetOffer1Accepted } from '@screens/PartnershipOnboarding/CheckOffer/Redux/sliceCaGetOffer1Accepted';
import { reducerCaGetOffer2Accepted } from '@screens/PartnershipOnboarding/CheckOffer/Redux/sliceCaGetOffer2Accepted';
import { reducerFinboxInitiateBank } from '@screens/PartnershipOnboarding/BankingInformation/Redux/sliceFinboxInitiateBank';
import { reducerCaApplicantBankList } from '@screens/PartnershipOnboarding/ApplicantDetailsScreen/Redux/sliceCaApplicantBankList';


const rootReducer = combineReducers({
  reducerEx,
  reducerPhoneVerification,
  reducerRpEmailVerification,
  reducerRpPhoneOtp,
  reducerRpPanDetails,
  reducerUploadSelfie,
  reducerRpEmailOtp,
  reducerRpAdhaarDetails,
  reducerRpBusinessLocation,
  reducerLeadProduct,
  reducerSubVariant,
  reducerVariant,
  reducerRpDistributionType,
  reducerCreateLead,
  reducerAccountVerification,
  reducerLeadListing,
  reducerCEPhoneVerification,
  reducerCEPhoneOtp,
  reducerRpCreditScore,
  reducerLeadFilterData,
  reducerCEReqLoanAmount,
  reducerCECibilScore,
  reducerLeadStatus,
  reducerRpBankVerification,
  reducerLogin,
  reducerEmploymentType,
  reducerCENetMonthSalary,
  reducerCEMonthlyObligation,
  reducerCePanDetails,
  reducerCEPinCode,
  reducerEsignHome,
  reducerPDFViewer,
  reducerSignedDocScreen,
  reducerLoadingScreen,
  reducerLeadUpdateSync,
  reducerCEEmailVerification,
  reducerCEEmailOtp,
  reducerPreSanctionLetter,
  reducerGetLeadCount,
  reducerPaymentGateway,
  reducerLeadBranch,
  reducerLeadRMName,
  reducerLeadDetails,
  reducerRpAadharConfirmation,
  reducerCustomerList,
  reducerMobileVerification,
  reducerLeadForm,
  reducerEmailVerification,
  reducerMobileOtpVerification,
  reducerEmailOtpVerification,
  reducerResendMobileOtp,
  reducerResendEmailOtp,
  reducerVerifyPanCardDetails,
  reducerVerifyPincodeDetails,
  reducerUpdateLead,
  reducerLeadDraft,
  reducerCaMobileVerification,
  reducerCaEmailVerification,
  reducerCaMobileOtpVerification,
  reducerCaEmailOtpVerification,
  reducerCaResendMobileOtp,
  reducerCaResendEmailOtp,
  reducerCoApplicantForm,
  reducerCaVerifyPanCardDetails,
  reducerCaAddUpdateDetails,
  reducerCaApplicantsInfo,
  reducerCaApplicantProfile,
  reducerCaInitiateOffer,
  reducerCaGetOfferDetails,
  reducerCaGetOffer1Rejected,
  reducerCaGetOffer2Rejected,
  reducerCaGetOffer1Accepted,
  reducerCaGetOffer2Accepted,
  reducerFinboxInitiateBank,
  reducerCaApplicantBankList
});
export default rootReducer;

// AuthNavigator.tsx
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import ScreenNetworkLogger from '@components/NetworkLogger/ScreenNetworkLogger';
import ScreenSignIn from '@screens/Auth/ScreenSignIn';
import ScreenDistributionType from '@screens/RpOnboarding/ScreenDistributionType';
import ScreenRpPhoneVerification from '@screens/RpOnboarding/ScreenRpPhoneVerification';
import ScreenDocReadyInformation from '@screens/RpOnboarding/ScreenDocReadyInformation';
import ApplicantDetailsScreen from '@screens/PartnershipOnboarding/ApplicantDetailsScreen';
import ScreenPartnerType from '@screens/RpOnboarding/ScreenPartnerType';
import ScreenRpEmailVerification from '@screens/RpOnboarding/ScreenRpEmailVerification';
import ScreenRpEmailConfirmation from '@screens/RpOnboarding/ScreenRpEmailConfirmation';
import ScreenPanDetails from '@screens/RpOnboarding/ScreenPanDetails';
import ScreenPanConfirmation from '@screens/RpOnboarding/ScreenPanConfirmation';
import ScreenBusinessLocation from '@screens/RpOnboarding/ScreenBusinessLocation';
import ScreenUploadSelfie from '@screens/RpOnboarding/ScreenUploadSelfie';
import TermsScreen from '@screens/RpOnboarding/ESign/TermsScreen';
import EsignHome from '@screens/RpOnboarding/ESign/EsignHome';
import PDFViewer from '@screens/RpOnboarding/ESign/PDFViewer';
import WebViewScreen from '@screens/WebViewScreen';
import SignedDocScreen from '@screens/RpOnboarding/ESign/SignedDocScreen';
import LoadingAndSuccessScreen from '@screens/RpOnboarding/ESign/LoadingAndSuccessScreen';
import ScreenRpPhoneOtp from '@screens/RpOnboarding/ScreenRpPhoneOtp';
import ScreenRpEmailOtp from '@screens/RpOnboarding/ScreenRpEmailOtp';
import ScreenRpAadharDetails from '@screens/RpOnboarding/Aadhaar/ScreenRpAadharDetails';
import ScreenRpAadhaarConfirmation from '@screens/RpOnboarding/Aadhaar/ScreenRpAadhaarConfirmation';
import ScreenCreditScore from '@screens/RpOnboarding/ScreenCreditScore';
import ScreenBankAccountVerification from '@screens/RpOnboarding/ScreenBankAccountVerification';
import ScreenAccountVerifiedSuccess from '@screens/RpOnboarding/ScreenAccountVerifiedSuccess';
import ScreenRpAadhaarOtp from '@screens/RpOnboarding/Aadhaar/ScreenRpAadhaarOtp';
import QuestionFormScreen from '@screens/RpOnboarding/ESign/QuestionForm';
// Partnership Stack
import CustomerList from '@screens/PartnershipOnboarding/CustomerList';
import BankingInformationScreen from '@screens/PartnershipOnboarding/BankingInformation';
import BankingList from '@screens/PartnershipOnboarding/BankingList';
import AccountAndBankInformationScreen from '@screens/PartnershipOnboarding/AccountAndBankInformation';
import CheckOfferScreen from '@screens/PartnershipOnboarding/CheckOffer';
import AddCoApplicantScreen from '@screens/PartnershipOnboarding/AddCoApplicant';
import NtcFlowCompleteScreen from '@screens/PartnershipOnboarding/CheckOffer/NtcFlowCompleteScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ScreenSignIn" component={ScreenSignIn} />
      <Stack.Screen
        name="ScreenDistributionType"
        component={ScreenDistributionType}
      />
      <Stack.Screen name="ScreenPartnerType" component={ScreenPartnerType} />
      <Stack.Screen
        name="ScreenDocReadyInformation"
        component={ScreenDocReadyInformation}
      />
       <Stack.Screen
        name="ApplicantDetailsScreen"
        component={ApplicantDetailsScreen}
      />
       <Stack.Screen
        name="CustomerList"
        component={CustomerList}
      />
       <Stack.Screen
        name="BankingInformationScreen"
        component={BankingInformationScreen}
      />
       <Stack.Screen
        name="NtcFlowCompleteScreen"
        component={NtcFlowCompleteScreen}
      />
       <Stack.Screen
        name="BankingList"
        component={BankingList}
      />
       <Stack.Screen
        name="AccountAndBankInformationScreen"
        component={AccountAndBankInformationScreen}
      />
      <Stack.Screen
        name="CheckOfferScreen"
        component={CheckOfferScreen}
      />
       <Stack.Screen
        name="AddCoApplicantScreen"
        component={AddCoApplicantScreen}
      />
      <Stack.Screen
        name="ScreenRpPhoneVerification"
        component={ScreenRpPhoneVerification}
      />
      <Stack.Screen name="ScreenRpPhoneOtp" component={ScreenRpPhoneOtp} />
      <Stack.Screen name="ScreenRpEmailOtp" component={ScreenRpEmailOtp} />
      <Stack.Screen
        name="ScreenRpEmailVerification"
        component={ScreenRpEmailVerification}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name="ScreenRpEmailConfirmation"
        component={ScreenRpEmailConfirmation}
      />
      <Stack.Screen name="ScreenPanDetails" component={ScreenPanDetails} />
      <Stack.Screen
        name="ScreenPanConfirmation"
        component={ScreenPanConfirmation}
      />
      <Stack.Screen
        name="ScreenRpAadharDetails"
        component={ScreenRpAadharDetails}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen name="ScreenRpAadhaarOtp" component={ScreenRpAadhaarOtp} />

      <Stack.Screen
        name="ScreenRpAadhaarConfirmation"
        component={ScreenRpAadhaarConfirmation}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name="ScreenBusinessLocation"
        component={ScreenBusinessLocation}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name="ScreenNetworkLogger"
        component={ScreenNetworkLogger}
      />
      <Stack.Screen name="ScreenUploadSelfie" component={ScreenUploadSelfie} />
      <Stack.Screen
        name="TermsScreen"
        component={TermsScreen}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen name="EsignHome" component={EsignHome} />
      <Stack.Screen name="PDFViewer" component={PDFViewer} />
      <Stack.Screen
        name="SignedDocScreen"
        component={SignedDocScreen}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen name="WebViewScreen" component={WebViewScreen} />
      <Stack.Screen
        name="LoadingAndSuccessScreen"
        component={LoadingAndSuccessScreen}
      />
      <Stack.Screen
        name="QuestionFormScreen"
        component={QuestionFormScreen}
      />
      <Stack.Screen
        name="ScreenCreditScore"
        component={ScreenCreditScore}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name="ScreenBankAccountVerification"
        component={ScreenBankAccountVerification}
      />
      <Stack.Screen
        name="ScreenAccountVerifiedSuccess"
        component={ScreenAccountVerifiedSuccess}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;

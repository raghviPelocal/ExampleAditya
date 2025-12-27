/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Image, StyleSheet} from 'react-native';
import {spacing} from '@design-system';
// import ScreenSelectApplication from '@screens/Auth/ScreenSelectApplication';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Images} from '@assets/Images';
import ScreenNetworkLogger from '@components/NetworkLogger/ScreenNetworkLogger';
import ConsentScreen from '@screens/CheckEligibility/ConsentScreen';
import ScreenNewLead from '@screens/LeadGeneration/ScreenNewLead';
import MobileScreen from '@screens/CheckEligibility/MobileScreen';
import OTPScreen from '@screens/CheckEligibility/OTPScreen';
import ScreenLeadListing from '@screens/LeadGeneration/ScreenLeadListing';
import ConsentCapturedScreen from '@screens/CheckEligibility/ConsentCapturedScreen';
import PanScreen from '@screens/CheckEligibility/PanScreen';
import ScreenReqLoanAmount from '@screens/CheckEligibility/ScreenReqLoanAmount';
import ScreenNetMonthSalary from '@screens/CheckEligibility/ScreenNetMonthSalary';
import ScreenMonthlyObligation from '@screens/CheckEligibility/ScreenMonthlyObligation';
import HomeScreen from '@screens/HomeScreen';
import {useTheme} from '@hooks/global/useTheme';
import {heightPixel, widthPixel} from '@utils/deviceUtils';
import ScreenPinCode from '@screens/CheckEligibility/ScreenPinCode';
import ScreenCeFetchCibil from '@screens/CheckEligibility/ScreenCeFetchCibil';
import ScreenEmploymentType from '@screens/CheckEligibility/ScreenEmploymentType';
import ScreenCECollectPayment from '@screens/CheckEligibility/ScreenCECollectPayment';
import ScreenPreSanctionLetter from '@screens/CheckEligibility/ScreenPreSanctionLetter';
import WebViewScreen from '@screens/WebViewScreen';
import ScreenCePanConfirmation from '@screens/CheckEligibility/ScreenCePanConfirmation';
import ScreenAddressVerify from '@screens/CheckEligibility/ScreenAddressVerify';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerContent from './CustomDrawerContent';
import ScreenMenu from '@screens/ScreenMenu';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import CheckEligibilityEmailVerification from '@screens/CheckEligibility/CheckEligibilityEmailVerification';
import EmailOtpScreen from '@screens/CheckEligibility/EmailOtpScreen';
import ScreenSendPaymentLink from '@screens/CheckEligibility/ScreenSendPaymentLink';
import ScreenPaymentProcessing from '@screens/CheckEligibility/ScreenPaymentProcessing';
import ScreenLeadDetails from '@screens/LeadGeneration/ScreenLeadDetails';
import IdentityVerificationScreen from '@screens/PartnershipOnboarding/IdentityVerification';
import OtpVerificationScreen from '@screens/PartnershipOnboarding/OtpVerification';
import CaOtpVerificationScreen from '@screens/PartnershipOnboarding/CaOtpVerification';
import CheckEligibilityScreen from '@screens/PartnershipOnboarding/CheckEligibility';
import CheckOfferScreen from '@screens/PartnershipOnboarding/CheckOffer';
import ApplicantDetailsScreen from '@screens/PartnershipOnboarding/ApplicantDetailsScreen';
import CoApplicantVerificationScreen from '@screens/PartnershipOnboarding/CoApplicantVerificationScreen';
import BankingInformationScreen from '@screens/PartnershipOnboarding/BankingInformation';
import AccountAndBankInformationScreen from '@screens/PartnershipOnboarding/AccountAndBankInformation';
import {useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
//import {ToastInformation} from '@utils/ToastUtil';

const custom = () => {
  return <CustomDrawerContent />;
};
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const {colors} = useTheme();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {dataGetDashboard} = useSelector(
    (state: rootState) => state.reducerGetLeadCount,
  );
  return (
    <Tab.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarInactiveTintColor: colors.primary.white,
        tabBarActiveTintColor: colors.primary.white,
        tabBarStyle: {
          height: heightPixel(60),
          paddingBottom: spacing[0],
          backgroundColor: colors.primary.pinkRed,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Images.FHomeIcon : Images.homeIcon}
              style={focused ? styles.imageIcon : styles.imageIcon1}
            />
          ),
        }}
      />
      <Tab.Screen
        name="AddLead"
        component={ScreenNewLead}
        listeners={{
          tabPress: e => {
            // Prevent default action
            if (
              !dataGetDashboard?.data?.permission_list.filter(
                item => item?.id === 14,
              )
            ) {
              //uncomment this line to enable add lead on partner side
              //ToastInformation('Coming Soon!');
              e.preventDefault();
            }
          },
        }}
        options={() => ({
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Images.FAddIcon : Images.addIcon}
              style={focused ? styles.imageIcon : styles.imageIcon1}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Home2"
        // TODO change ScreenLeadListing to HomeScreen
        // component={HomeScreen}
        component={ScreenMenu}
        listeners={{
          tabPress: e => {
            // Prevent default action
            e.preventDefault();
            (navigation as any)?.openDrawer();
          },
        }}
        options={() => ({
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Images.FHamburger : Images.hamburger}
              style={focused ? styles.imageIcon : styles.imageIcon1}
            />
          ),
        })}
      />
      {/* <Tab.Screen
        name="Meetings"
        component={ScreenExample}
        options={() => ({
          tabBarLabel: 'Meetings',
          tabBarLabelStyle: styles.tabTextStyle,
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Images.checkedBox : Images.checkedBox}
              style={styles.imageIconMeetings}
            />
          ),
        })}
      /> */}
    </Tab.Navigator>
  );
};

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={custom}
      screenOptions={{
        drawerPosition: 'right',
        headerShown: false,
        drawerType: 'front',
      }}>
      <Drawer.Screen name="TabNavigator" component={TabNavigator} />
    </Drawer.Navigator>
  );
};

const MainStack = createNativeStackNavigator();

const MainNavigator = () => {
  return (
    <MainStack.Navigator screenOptions={{headerShown: false}}>
      <MainStack.Screen name="DrawerNavigator" component={DrawerNavigator} />
      <MainStack.Screen name="ScreenNewLead" component={ScreenNewLead} />
      <MainStack.Screen
        name="ScreenNetworkLogger"
        component={ScreenNetworkLogger}
      />
      <MainStack.Screen
        name="ScreenLeadListing"
        component={ScreenLeadListing}
      />
      <MainStack.Screen name="BottomTabBar" component={TabNavigator} />
      {/* <Stack.Navigator screenOptions={{headerShown: false}}> */}
      <MainStack.Screen name="MobileScreen" component={MobileScreen} />
      <MainStack.Screen name="OTPScreen" component={OTPScreen} />
      <MainStack.Screen name="ConsentScreen" component={ConsentScreen} />
      <MainStack.Screen name="IdentityVerificationScreen" component={IdentityVerificationScreen} />
      <MainStack.Screen
        name="ConsentCapturedScreen"
        component={ConsentCapturedScreen}
      />
      <MainStack.Screen name="PanScreen" component={PanScreen} />
      <MainStack.Screen name="ScreenPinCode" component={ScreenPinCode} />
      <MainStack.Screen
        name="ScreenAddressVerify"
        component={ScreenAddressVerify}
        options={{gestureEnabled: false}}
      />
      <MainStack.Screen
        name="ScreenReqLoanAmount"
        component={ScreenReqLoanAmount}
      />
        {/* <MainStack.Screen
        name="IdentityVerificationScreen"
        component={IdentityVerificationScreen}
      /> */}
       <MainStack.Screen
        name="OtpVerificationScreen"
        component={OtpVerificationScreen}
      />
       <MainStack.Screen
        name="CaOtpVerificationScreen"
        component={CaOtpVerificationScreen}
      />
       <MainStack.Screen
        name="CheckEligibilityScreen"
        component={CheckEligibilityScreen}
      />
       <MainStack.Screen
        name="ApplicantDetailsScreen"
        component={ApplicantDetailsScreen}
      />
       <MainStack.Screen
        name="CheckOfferScreen"
        component={CheckOfferScreen}
      />
       <MainStack.Screen
        name="BankingInformationScreen"
        component={BankingInformationScreen}
      />
       <MainStack.Screen
        name="CoApplicantVerificationScreen"
        component={CoApplicantVerificationScreen}
      />
       <MainStack.Screen
        name="AccountAndBankInformationScreen"
        component={AccountAndBankInformationScreen}
      />
      <MainStack.Screen
        name="ScreenNetMonthSalary"
        component={ScreenNetMonthSalary}
      />
      <MainStack.Screen
        name="ScreenMonthlyObligation"
        component={ScreenMonthlyObligation}
      />
      <MainStack.Screen
        name="ScreenCeFetchCibil"
        component={ScreenCeFetchCibil}
        options={{gestureEnabled: false}}
      />
      <MainStack.Screen
        name="ScreenEmploymentType"
        component={ScreenEmploymentType}
      />
      <MainStack.Screen
        name="ScreenCECollectPayment"
        component={ScreenCECollectPayment}
      />
      <MainStack.Screen
        name="ScreenPreSanctionLetter"
        component={ScreenPreSanctionLetter}
        options={{gestureEnabled: false}}
      />
      <MainStack.Screen name="WebViewScreen" component={WebViewScreen} />
      <MainStack.Screen
        name="ScreenCePanConfirmation"
        component={ScreenCePanConfirmation}
      />

      <MainStack.Screen
        name="CheckEligibilityEmailVerification"
        component={CheckEligibilityEmailVerification}
      />
      <MainStack.Screen name="EmailOtpScreen" component={EmailOtpScreen} />
      <MainStack.Screen
        name="ScreenSendPaymentLink"
        component={ScreenSendPaymentLink}
      />
      <MainStack.Screen
        name="ScreenPaymentProcessing"
        component={ScreenPaymentProcessing}
      />
      <MainStack.Screen
        name="ScreenLeadDetails"
        component={ScreenLeadDetails}
      />
    </MainStack.Navigator>
  );
};

const styles = StyleSheet.create({
  imageIcon: {
    resizeMode: 'contain',
    height: heightPixel(60),
    width: widthPixel(60),
    marginTop: spacing[1],
  },
  imageIcon1: {
    resizeMode: 'contain',
    height: heightPixel(30),
    width: widthPixel(30),
    marginTop: spacing[1],
  },
});
export default MainNavigator;

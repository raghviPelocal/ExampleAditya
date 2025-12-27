import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import ComponentOtpView from '@components/ComponentOtpView';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import getStyles from './style';
import { fetchMobileOtpVerification, clearMobileOtpVerificationData } from './Redux/sliceMobileOtpVerification';
import { fetchEmailOtpVerification } from './Redux/sliceEmailOtpVerification';
import { fetchResendMobileOtp } from './Redux/sliceResendMobileOtp';
import { fetchResendEmailOtp } from './Redux/sliceResendEmailOtp';
import TopRightActionButton from '@components/TopRightActionButton';
import { useTheme } from '@hooks/global/useTheme';
import { ToastSuccess } from '@utils/ToastUtil';
import LogoHeader from '@components/LogoHeader';

const OtpVerificationScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  // const styles = getStyles();
  const dispatch = useDispatch();

  const [mobileOtp, setMobileOtp] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [mobileOtpError, setMobileOtpError] = useState(false);
  const [emailOtpError, setEmailOtpError] = useState(false);

  const mobileOtpRef = useRef<any>(null);
  const emailOtpRef = useRef<any>(null);

  const { mobile, email } = useSelector((state: rootState) => state.reducerLeadForm);

  const mobileVerification = useSelector((state: rootState) => state.reducerMobileOtpVerification);
  const emailVerification = useSelector((state: rootState) => state.reducerEmailOtpVerification);

  const isMobileVerifying = useSelector((state: rootState) => state.reducerMobileOtpVerification.isLoading);
  const isEmailVerifying = useSelector((state: rootState) => state.reducerEmailOtpVerification.isLoading);
  const isVerifying = isMobileVerifying || isEmailVerifying;

  const lead_id = mobileVerification?.verificationData?.data?.leadData?.id;

  useEffect(() => {
    return () => {
      setEmailOtp('');
      setMobileOtp('');
    }
  }, []);


  useEffect(() => {
    const mobileOk =
      mobileVerification?.verificationData?.statusCode === 200 &&
      mobileVerification?.verificationData?.data?.status;
    const emailOk =
      emailVerification?.verificationData?.statusCode === 200 &&
      emailVerification?.verificationData?.data?.status;

    if (mobileOk && emailOk) {
      ToastSuccess(
        "Success!\nCongratulations! You have been successfully authenticated"
      );
      setTimeout(() => {
        navigation.navigate('CheckEligibilityScreen');
      }, 800);

    }

    if (mobileVerification.error) setMobileOtpError(true);
    if (emailVerification.error) setEmailOtpError(true);
  }, [mobileVerification, emailVerification]);

  useEffect(() => {
    if (mobileOtp.length === 6) {
      setTimeout(() => {
        emailOtpRef.current?.focus();
      }, 100);
    }
  }, [mobileOtp]);

  const handleConfirm = () => {
    setMobileOtpError(false);
    setEmailOtpError(false);

    if (mobileOtp.length !== 6) {
      setMobileOtpError(true);
      return;
    }
    if (emailOtp.length !== 6) {
      setEmailOtpError(true);
      return;
    }

    dispatch(fetchMobileOtpVerification({ mobile: Number(mobile), otp: Number(mobileOtp) }));

    if (lead_id && email) {
      dispatch(fetchEmailOtpVerification({ lead_id: Number(lead_id), email, otp: Number(emailOtp) }));
    }
  };

  const handleResendMobileOtp = () => {
    if (mobile) dispatch(fetchResendMobileOtp({ mobile: Number(mobile) }));
  };

  const handleResendEmailOtp = () => {
    if (lead_id && email) dispatch(fetchResendEmailOtp({ lead_id: Number(lead_id), email }));
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={'Applicant Verification'}
          navigation={navigation}
          canGoBack={true}
        />
        {/* Top-right reusable button */}
        <View style={styles.headerRight}>
          <TopRightActionButton
            title="Return to RM Journey"
            onPress={() => navigation.goBack()}  // or your custom handler
          />
        </View>

        <View style={styles.card}>
          {/* <Text style={styles.cardTitle}>Applicant Verification</Text> */}

          {/* Mobile section */}
          <Text style={styles.sectionHelper}>
            Please enter the verification code sent to your registered mobile number.
          </Text>

          <View style={styles.otpHolder}>
            <ComponentOtpView
              ref={mobileOtpRef}
              otpValue={mobileOtp}
              setOtpValue={setMobileOtp}
              otpError={mobileOtpError}
              errorMessage={mobileOtpError ? 'Invalid OTP' : ''}
            />
          </View>

          <TouchableOpacity onPress={handleResendMobileOtp}>
            <Text style={styles.resendLink}>Resend OTP?</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Email section */}
          <Text style={styles.sectionHelper}>
            Please enter the verification code sent to your contact&apos;s registered email id.
          </Text>

          <View style={styles.otpHolder}>
            <ComponentOtpView
              ref={emailOtpRef}
              otpValue={emailOtp}
              setOtpValue={setEmailOtp}
              otpError={emailOtpError}
              errorMessage={emailOtpError ? 'Invalid OTP' : ''}
            />
          </View>

          <TouchableOpacity onPress={handleResendEmailOtp}>
            <Text style={styles.resendLink}>Resend OTP?</Text>
          </TouchableOpacity>

          {/* Buttons stack */}
          <View style={styles.buttonsStack}>
            <CustomButton
              isLoading={isVerifying}
              title="Verify"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              handleButtonPress={handleConfirm}
              buttonWidth="100%"
              buttonColor={colors.primary.buttonGreenNew}
            />

            <CustomButton
              title="Cancel"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              handleButtonPress={() => navigation.goBack()}
              buttonWidth="100%"
              buttonColor={colors.primary.buttonPurple}
              customButtonStyle={styles.cancelBtn}
            />
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default OtpVerificationScreen;

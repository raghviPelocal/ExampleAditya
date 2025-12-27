// index.tsx
import React, { useMemo, useEffect, useState } from 'react';
import { View, Text, SafeAreaView, Keyboard, TouchableWithoutFeedback, Alert, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';

import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import { fetchMobileOtp, clearMobileVerificationData } from './Redux/sliceMobileVerification';
import { fetchEmailOtp, clearEmailVerificationData } from './Redux/sliceEmailVerification';
import { ToastSuccess } from '@utils/ToastUtil';
import TopRightActionButton from '@components/TopRightActionButton';
import PartnershipLogoHeader from '@components/PartnershipLogoHeader';
import LogoHeader from '@components/LogoHeader';

const IdentityVerificationScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const draft = useSelector((state: rootState) => state.reducerLeadDraft.data);



  const { mobile: mobileNumber, email } = useSelector((state: rootState) => state.reducerLeadForm);

  const { verificationData: mobileVerificationData, isLoading: isMobileLoading } =
    useSelector((state: rootState) => state.reducerMobileVerification);
  const { verificationData: emailVerificationData, isLoading: isEmailLoading } =
    useSelector((state: rootState) => state.reducerEmailVerification);

  const [sentEmailOtp, setSentEmailOtp] = useState(false);
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [isChecked, setIsChecked] = useState(false);


  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearMobileVerificationData());
    dispatch(clearEmailVerificationData());
    setSentEmailOtp(false);
  }, []);

  // useEffect(() => {
  //   if (
  //     mobileVerificationData?.statusCode === 200 &&
  //     mobileVerificationData?.data?.status &&
  //     !sentEmailOtp
  //   ) {
  //     const lead_id = mobileVerificationData?.data?.response?.id;
  //     if (lead_id && email) {
  //       dispatch(fetchEmailOtp({ email, lead_id }));
  //       setSentEmailOtp(true);
  //     } else {
  //       Alert.alert('Error', 'Lead ID or Email missing.');
  //     }
  //   }
  // }, [mobileVerificationData, email, sentEmailOtp, dispatch]);

  useEffect(() => {
    const ok =
      mobileVerificationData?.statusCode === 200 &&
      mobileVerificationData?.data?.status === true;
    if (!ok || sentEmailOtp) return;

    const respRaw = mobileVerificationData.data.response;
    const resp = Array.isArray(respRaw) ? respRaw[0] : respRaw;

    const leadId = resp?.id ?? null;
    const emailToUse = (email?.trim() || resp?.email || '').trim();

    if (!leadId || !emailToUse) return;

    setSentEmailOtp(true); // latch before dispatch to avoid double fire
    dispatch(fetchEmailOtp({ email: emailToUse, lead_id: Number(leadId) }));
  }, [mobileVerificationData, email, sentEmailOtp, dispatch]);



  useEffect(() => {
    if (
      mobileVerificationData?.statusCode === 200 && mobileVerificationData?.data?.status &&
      emailVerificationData?.statusCode === 200 && emailVerificationData?.data?.status
    ) {
      ToastSuccess(
        "Verification Code Sent!\nVerification code has been sent to your contact's registered mobile number & email id."
      );
      setTimeout(() => {
        navigation.navigate('OtpVerificationScreen');
      }, 800);
    }
  }, [mobileVerificationData, emailVerificationData, navigation]);

  const isLoading = isMobileLoading || isEmailLoading;

  const handleVerify = () => {
    setMobileNumberError('');
    setEmailError('');

    const mobileErr = getMobileError(mobileNumber);
    const emailErr = getEmailError(email);

    let isValid = true;
    if (mobileErr) { setMobileNumberError(mobileErr); isValid = false; }
    if (emailErr) { setEmailError(emailErr); isValid = false; }

    if (isValid) {
      setSentEmailOtp(false);
      dispatch(fetchMobileOtp({ mobile: Number(mobileNumber) }));
    }
  };

  const getMobileError = (number?: string) => {
    if (!number) return 'Please enter 10-digits mobile number';
    if (!/^[0-9]{10}$/.test(number)) return 'Please enter 10-digits mobile number';
    if (!/^[6-9]/.test(number)) return 'Please enter a valid mobile number';
    return '';
  };

  const getEmailError = (value?: string) => {
    if (!value?.trim()) return 'Please enter valid email id';
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(value.trim())) return 'Please enter valid email id';
    return '';
  };

  return (
    // <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
    <SafeAreaView style={styles.mainContainer}>
      <LogoHeader
        title={'Applicant Verification'}
        navigation={navigation}
        canGoBack={true}
      />
      {/* Top-right button row */}
      <View style={styles.topRightRow}>
        <TopRightActionButton
          title="Return to RM Journey"
          onPress={() => navigation.goBack()}  // or your custom handler
        />
      </View>
      <View style={styles.cardContainer}>
        {/* <Text style={styles.title}>Applicant Verification</Text> */}

        <CustomInputField
          inputHeader={<Text><Text style={{ color: 'red' }}>*</Text> Mobile Number</Text>}
          value={mobileNumber}
          editable={false}
          placeHolder="Mobile Number"
          customInputWrapperStyle={[styles.input, styles.disabledInput]}
          customInputTextStyle={styles.disabledInputText}
        />
        {!!mobileNumberError && <Text style={styles.errorText}>{mobileNumberError}</Text>}

        <CustomInputField
          inputHeader={<Text><Text style={{ color: 'red' }}>*</Text> Email ID</Text>}
          value={email}
          editable={false}
          placeHolder="Email"
          customInputWrapperStyle={[styles.input, styles.disabledInput]}
          customInputTextStyle={styles.disabledInputText}
        />
        {!!emailError && <Text style={styles.errorText}>{emailError}</Text>}

        {/* Terms & Conditions row (visual only for now) */}
        <View style={styles.tcRow}>
          <TouchableOpacity
            onPress={() => setIsChecked(!isChecked)}
            style={[styles.checkBox, isChecked && styles.checkBoxChecked]}
          >
            {isChecked && <Text style={styles.checkMark}>✓</Text>}
          </TouchableOpacity>
          <Text
            style={styles.tcLink}
            onPress={() => {
              console.log('Terms & Conditions clicked');
            }}
          >
            Terms & Conditions
          </Text>
        </View>

        <View style={styles.buttonsStack}>
          <CustomButton
            isLoading={isLoading}
            title="Send OTP"
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            handleButtonPress={handleVerify}
            buttonWidth="100%"
          />
          <CustomButton
            title="Cancel"
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonPurple}
            handleButtonPress={() => navigation.goBack()}
            buttonWidth="100%"
            customButtonStyle={styles.cancelBtn}
          />
        </View>
      </View>
    </SafeAreaView>
    // </TouchableWithoutFeedback>
  );
};

export default IdentityVerificationScreen;

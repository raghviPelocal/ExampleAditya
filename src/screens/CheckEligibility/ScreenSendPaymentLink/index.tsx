import {
  Text,
  SafeAreaView,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {} from 'react-native';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {rootState} from '@services/redux/rootState';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearPaymentSendLink,
  // fetchPaymentLink,
  sendPaymentLink,
} from './Redux/slicepaymentLink';

const TAG = 'ScreenSendPaymentLink';

const ScreenSendPaymentLink = ({navigation, route}) => {
  const {ceMobileNo, ceEmail} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const [mobileNumber, setMobileNumber] = useState<string>(ceMobileNo || '');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  const [email, setEmail] = useState<string>(ceEmail || '');
  const [emailError, setEmailError] = useState<string>('');
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const paymentLink = route?.params?.paymentLink || '';
  const dispatch = useDispatch();

  // const {ceLeadDataId} = useSelector(
  //   (state: rootState) => state.reducerCEPhoneOtp,
  // );
  const {paymentSendLinkData} = useSelector(
    (state: rootState) => state.reducerPaymentGateway,
  );

  const validateMobileNumber = () => {
    if (!mobileNumber) {
      setMobileNumberError('Please enter 10-digits mobile number.');
      return false;
    }

    const isValidLength = /^[0-9]{10}$/.test(mobileNumber);
    const isValidFirstDigit = /^[6-9]/.test(mobileNumber);

    if (!isValidLength) {
      setMobileNumberError('Please enter 10-digits mobile number');
      return false;
    }

    if (!isValidFirstDigit) {
      setMobileNumberError('Please enter a valid mobile number ');
      return false;
    }

    return true;
  };

  const validateEmail = () => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(email.trim())) {
      setEmailError('Please enter valid email id');
      return false;
    }
    return true;
  };

  const onPressContinue = () => {
    const isValidEmail = validateEmail();
    const isValidNumber = validateMobileNumber();
    if (isValidEmail && isValidNumber && paymentLink) {
      const sendLinkReqBody = {
        email: email.trim(),
        mobile: Number(mobileNumber.trim()),
        payment_link: paymentLink.trim(),
      };
      dispatch(sendPaymentLink(sendLinkReqBody));
    }
    //  else {
    //   dispatch(fetchPaymentLink(ceLeadDataId));
    //   navigation.navigate('ScreenCECollectPayment');
    // }
  };

  useEffect(() => {
    if (paymentSendLinkData?.statusCode === 200) {
      if (paymentSendLinkData?.data?.bypass_mode) {
        navigation.navigate('ScreenPreSanctionLetter');
        return;
      }
      navigation.navigate('ScreenPaymentProcessing');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentSendLinkData]);

  useEffect(() => {
    if (mobileNumber.length === 10 && /^[6-9]/.test(mobileNumber)) {
      setMobileNumberError('');
    }
    if (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(email)) {
      setMobileNumberError('');
    }
  }, [mobileNumber, email]);

  useEffect(() => {
    return () => {
      dispatch(clearPaymentSendLink());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <LogoHeader
            title={t('paymentLink.heading')}
            navigation={navigation}
            canGoBack={true}
          />
          <Text style={styles.text1}>{t('paymentLink.payText')}</Text>
          <View style={styles.numberContainer}>
            <CustomInputField
              inputHeader={t('paymentLink.custMobNo')}
              placeHolder={'Enter your Mobile Number'}
              value={mobileNumber}
              setValue={setMobileNumber}
              keyboardType={'number-pad'}
              maxLength={10}
              onFocus={() => setMobileNumberError('')}
              showPrefix={true}
              // autoFocus
            />
            {mobileNumberError ? (
              <Text style={styles.errorText}>{mobileNumberError}</Text>
            ) : null}
            <CustomInputField
              inputHeader={t('paymentLink.youCan')}
              placeHolder={'Add customer’s email ID'}
              value={email}
              setValue={setEmail}
              maxLength={100}
              onFocus={() => setEmailError('')}
            />
            {emailError ? (
              <Text style={styles.errorText}>{emailError}</Text>
            ) : null}
          </View>
          <View style={styles.footerContainer}>
            <View style={styles.btnContainer}>
              <CustomButton
                title={t('paymentLink.sendLink')}
                // isLoading={isLoadingRpEmail}
                buttonWidth={screen.w * 0.85}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.buttonGreenNew}
                handleButtonPress={onPressContinue}
              />
            </View>
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenSendPaymentLink;

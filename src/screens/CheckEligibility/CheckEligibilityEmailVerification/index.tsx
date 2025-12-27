import {
  View,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomInputField from '@components/CustomInputField';
import {useLocale} from '@hooks/global/useLocale';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import LogoHeader from '@components/LogoHeader';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import {useIsFocused} from '@react-navigation/native';
import {
  clearCEEmailVerifyData,
  fetchCEEmailOtp,
} from './Redux/sliceCEEmailVerification';
import useGoBackHandler from '@hooks/global/useBackHandler';
import {infoLog} from '@utils/LogUtils';

const TAG = 'CheckEligibilityEmailVerification';

const CheckEligibilityEmailVerification = ({navigation}) => {
  const isFocused = useIsFocused();
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const {translate: t} = useLocale();
  const dispatch = useDispatch();

  useGoBackHandler(() => {
    return true;
  }, []);

  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {otpDataCEEmail, isLoadingCEEmail} = useSelector(
    (state: rootState) => state.reducerCEEmailVerification,
  );

  useEffect(() => {
    if (otpDataCEEmail?.data?.status) {
      navigation.navigate('EmailOtpScreen', {email: email?.trim()});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpDataCEEmail]);

  useEffect(() => {
    return () => {
      infoLog(`${TAG}: Cleanup Function`);
      dispatch(clearCEEmailVerifyData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const onPressContinue = () => {
    const isValidEmail = validateEmail();
    if (isValidEmail) {
      const emailReqBody = {
        lead_id: ceLeadDataId,
        email: email.trim(),
      };
      dispatch(fetchCEEmailOtp(emailReqBody));
    }
  };

  const validateEmail = () => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(email.trim())) {
      setEmailError('Please enter valid email id');
      return false;
    }
    return true;
  };

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <LogoHeader
            title={t('rpEmailVerification.emailDetails')}
            navigation={navigation}
            canGoBack={true}
          />
          <View style={styles.flex}>
            <View style={styles.numberContainer}>
              <CustomInputField
                inputHeader={'Email ID'}
                placeHolder={'Enter your Email ID'}
                value={email}
                setValue={setEmail}
                maxLength={100}
                autoFocus
                onFocus={() => setEmailError('')}
                error={emailError}
              />
            </View>
          </View>
          <BackNextButtonFooter
            nextButtonClick={onPressContinue}
            isLoading={isLoadingCEEmail}
          />
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default CheckEligibilityEmailVerification;

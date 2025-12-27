import React, {useEffect, useMemo, useState} from 'react';
import {View, ScrollView} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import CustomInputField from '@components/CustomInputField';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearCEPhoneVerificationData,
  fetchCEOtp,
} from './Redux/sliceCEPhoneVerification';
import {rootState} from '@services/redux/rootState';
import {consoleDebug} from '@utils/deviceUtils';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useIsFocused} from '@react-navigation/native';

const TAG = 'MobileScreen';

const MobileScreen = ({navigation}) => {
  const isFocused = useIsFocused();
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');

  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (mobileNumber.length === 10 && /^[6-9]/.test(mobileNumber.trim())) {
      setMobileNumberError('');
    }
  }, [mobileNumber]);

  const {ceOtpData, isLoading} = useSelector(
    (state: rootState) => state.reducerCEPhoneVerification,
  );

  useEffect(() => {
    if (ceOtpData?.data?.status) {
      navigation.navigate('OTPScreen', {
        mobileNumber: Number(mobileNumber.trim()),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ceOtpData]);

  useEffect(() => {
    return () => {
      consoleDebug({
        tag: 'Screen Check Eligibility PhoneVerification Cleanup Function',
      });
      dispatch(clearCEPhoneVerificationData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const onPressContinue = () => {
    const isValidMobileNumber = validateMobileNumber(mobileNumber.trim());
    if (isValidMobileNumber) {
      const requestBody = {
        mobile: Number(mobileNumber.trim()),
      };
      dispatch(fetchCEOtp(requestBody));
    }
  };

  const validateMobileNumber = number => {
    if (!number) {
      setMobileNumberError('Please enter a mobile number.');
      return false;
    }

    const isValidLength = /^[0-9]{10}$/.test(number);
    const isValidFirstDigit = /^[6-9]/.test(number);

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

  return (
    <ErrorBoundary tag={TAG}>
      <View style={styles.mainContainer}>
        <LogoHeader
          title={t('checkEligibility.mobileScreen.header')}
          navigation={navigation}
          canGoBack={true}
        />
        <ScrollView>
          <View style={styles.textViewStyle}>
            <CustomInputField
              setValue={setMobileNumber}
              inputHeader={t('checkEligibility.mobileScreen.label')}
              placeHolder={t('checkEligibility.mobileScreen.placeHolder')}
              value={mobileNumber}
              keyboardType="phone-pad"
              error={mobileNumberError}
              autoFocus
              showPrefix
              maxLength={10}
              onFocus={() => setMobileNumberError('')}
            />
          </View>
        </ScrollView>
        <BackNextButtonFooter
          nextButtonClick={onPressContinue}
          isLoading={isLoading}
        />
      </View>
    </ErrorBoundary>
  );
};

export default MobileScreen;

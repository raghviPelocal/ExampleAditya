import React, {useEffect, useMemo, useState} from 'react';
import {View, ScrollView, Text, TouchableOpacity, Keyboard} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import ComponentOtpView from '@components/ComponentOtpView';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {consoleDebug, screen} from '@utils/deviceUtils';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {
  clearCePhoneOtpData,
  resendCeOtp,
  verifyCeOtp,
} from './Redux/sliceCEPhoneOtp';
import {Loader} from '@components/Loader';
import CustomEmptyModal from '@components/CustomEmptyModal';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import CustomButton from '@components/CustomButton';
import {Image} from 'react-native';
import {Images} from '@assets/Images';

const RESEND_TIMER = 60;
const TAG = 'OTPScreen';

const OTPScreen = ({route, navigation}) => {
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [trackModalVisible, setTrackModalVisible] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [startTimer, setStartTimer] = useState<boolean>(false);
  const mobileNumber = route?.params?.mobileNumber || '';
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const timerLabel = timer < 10 ? `0${timer}` : timer;

  const dispatch = useDispatch();
  const {ceOtpVerifyData, resendCEOtpData, isLoading, isLoadingResend} =
    useSelector((state: rootState) => state.reducerCEPhoneOtp);

  useEffect(() => {
    if (ceOtpVerifyData?.data?.status) {
      if (
        ceOtpVerifyData?.data?.leadData?.completed_steps &&
        ceOtpVerifyData?.data?.leadData?.completed_steps > 1
      ) {
        setTrackModalVisible(true);
      } else {
        navigation.replace('ConsentCapturedScreen');
      }
    } else {
      setOtpError(true);
      switch (ceOtpVerifyData?.data?.responseCode) {
        case 101:
          setErrorMessage(t('rpOtp.errorOtpInvalid'));
          break;
        case 102:
          setErrorMessage(t('rpOtp.errorOtpExpire'));
          break;
        default:
          setErrorMessage(t('rpOtp.errorOtpInvalid'));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ceOtpVerifyData]);

  useEffect(() => {
    if (otp?.length === 6) {
      Keyboard.dismiss();
    } else {
      setOtpError(false);
    }
  }, [otp]);

  useEffect(() => {
    if (timer === RESEND_TIMER) {
      setStartTimer(true);
    }
    if (startTimer) {
      if (timer > 0) {
        setTimeout(() => {
          setTimer(timer - 1);
        }, 1000);
      }
      if (timer === 0) {
        setStartTimer(false);
      }
    }
    return () => {
      clearTimeout(timer);
    };
  }, [timer, startTimer]);

  useEffect(() => {
    if (resendCEOtpData?.data?.status) {
      setTimer(RESEND_TIMER);
      setErrorMessage('');
      setOtpError(false);
      setOtp('');
    }
  }, [resendCEOtpData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `Check Eligibility ${TAG}: Cleanup Function`});
      dispatch(clearCePhoneOtpData());
      setTimer(RESEND_TIMER);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPressContinue = () => {
    if (otp?.length === 6) {
      const otpRegex = /^(?!0)\d{6}$/;
      const isValidOtp = otpRegex.test(otp);
      if (isValidOtp) {
        const verifyOtpRequestBody = {
          mobile: mobileNumber,
          otp: Number(otp),
        };
        dispatch(verifyCeOtp(verifyOtpRequestBody));
      } else {
        setOtpError(true);
        setErrorMessage(t('rpOtp.errorOtpInvalid'));
      }
    } else {
      setOtpError(true);
      setErrorMessage(t('rpOtp.errorOtpIncomplete'));
    }
  };

  const numberLabel = `+91 ${mobileNumber.toString().slice(0, 5)} ${mobileNumber
    .toString()
    .slice(5, 10)}`;

  return (
    <ErrorBoundary tag={TAG}>
      <View style={styles.mainContainer}>
        <LogoHeader
          title={t('checkEligibility.otpScreen.header')}
          navigation={navigation}
          canGoBack={true}
        />
        <ScrollView bounces={false} keyboardShouldPersistTaps="always">
          <Text style={styles.subTitle}>
            {`${t('checkEligibility.otpScreen.otpSentTo')}${numberLabel}`}
          </Text>
          <View style={styles.otpViewWrapper}>
            <ComponentOtpView
              otpValue={otp}
              setOtpValue={setOtp}
              otpError={otpError}
              errorMessage={errorMessage}
            />
            <View style={styles.resendWrapper}>
              <TouchableOpacity
                disabled={startTimer}
                onPress={() => dispatch(resendCeOtp(mobileNumber))}>
                <Text
                  style={
                    startTimer
                      ? [styles.resentOtpStyle, styles.disableColor]
                      : styles.resentOtpStyle
                  }>
                  {t('checkEligibility.otpScreen.resendOtp')}
                </Text>
              </TouchableOpacity>
              <Text style={styles.timerStyle}>{`${t(
                'rpOtp.zeroes',
              )}${timerLabel}`}</Text>
            </View>
          </View>
        </ScrollView>
        <BackNextButtonFooter
          nextButtonClick={onPressContinue}
          isLoading={isLoading}
        />
        <TouchableOpacity
          style={styles.buttonStyle}
          onPress={() => navigation.goBack()}>
          <Text style={styles.buttonTextStyle}>{t('rpOtp.noButtonLabel')}</Text>
        </TouchableOpacity>
        <Loader show={isLoadingResend} />
      </View>
      <CustomEmptyModal visible={trackModalVisible}>
        <View style={styles.modalStyle}>
          <Image
            source={Images.checkMarkAnimated}
            style={[styles.imageStyle]}
            resizeMode="contain"
          />
          <Text style={[styles.modalText]}>{t('rpOtp.continueModalText')}</Text>
          <View style={styles.buttonContainer}>
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('rpOtp.continueModalCTA1')}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={() => {
                setTrackModalVisible(false);
                setTimeout(() => {
                  navigation.replace('ConsentCapturedScreen');
                }, 250);
              }}
              buttonHeight={screen.h * 0.06}
              customButtonTextStyle={styles.modalButtonTextStyle}
            />
          </View>
        </View>
      </CustomEmptyModal>
    </ErrorBoundary>
  );
};

export default OTPScreen;

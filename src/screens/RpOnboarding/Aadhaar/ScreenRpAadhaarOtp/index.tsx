import {
  View,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import getStyles from './style';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import { consoleDebug, heightPixel } from '@utils/deviceUtils';

import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {
  clearRpAadharOtpData,
  sendAadharOtp,
  verifyAadharOtp,
} from '../ScreenRpAadharDetails/Redux/sliceRpAadharDetails';
import Toast from 'react-native-toast-message';
import { maskString } from '@utils/StringUtils';
import If from '@components/If';
import { Text } from 'react-native';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import CustomButton from '@components/CustomButton';
import ComponentOtpView from '@components/ComponentOtpView';
import GoBackButton from '@components/GoBackButton';

const RESEND_TIMER = 60;

const TAG = 'ScreenRpAadharOtp';

const ScreenRpAadhaarOtp = ({ navigation, route }) => {
  const { aadharNumber } = route?.params;
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [startTimer, setStartTimer] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const timerLabel = timer < 10 ? `0${timer}` : timer;

  const dispatch = useDispatch();
  const {
    isLoadingVerifyOtp,
    isLoadingSendAadharOtp,
    responseSendAadharOtp,
    responseVerifyAadharOtp,
  } = useSelector((state: rootState) => state.reducerRpAdhaarDetails);

  const closeScreen = () => {
    navigation.goBack();
  };

  useEffect(() => {
    if (responseSendAadharOtp?.data?.statusCode) {
      setOtpError(true);
      switch (responseSendAadharOtp?.data?.statusCode) {
        case 101:
          Toast.show({
            type: 'error',
            text1: t('aadharDetails.sendOtpError102'),
            position: 'top',
            topOffset: heightPixel(70),
          });
          break;
        case 102:
          Toast.show({
            type: 'error',
            text1: t('aadharDetails.sendOtpError104'),
            position: 'top',
            topOffset: heightPixel(70),
          });
          break;
        case 104:
          Toast.show({
            type: 'error',
            text1: t('aadharDetails.sendOtpError104'),
            position: 'top',
            topOffset: heightPixel(70),
          });
          break;
        case 105:
          Toast.show({
            type: 'error',
            text1: t('aadharDetails.sendOtpError105'),
            position: 'top',
            topOffset: heightPixel(70),
          });
          break;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseSendAadharOtp]);

  useEffect(() => {
    // console.log('getting response------->>>>>>>',responseVerifyAadharOtp);
    if (responseVerifyAadharOtp?.statusCode === 200) {
      if (responseVerifyAadharOtp?.data?.statusCode === 101) {
        navigation.replace('ScreenRpAadhaarConfirmation', {
          data: responseVerifyAadharOtp?.data,
          closeScreen: closeScreen,
        });
        return;
      } else if (responseVerifyAadharOtp?.data?.statusCode === 402) {
        navigation.navigate('ScreenRpAadharDetails');
        setOtpError(true);
        Toast.show({
          type: 'error',
          text1: 'Aadhaar Service is Down',
          position: 'top',
          topOffset: heightPixel(70),
        });
      } else {
        setOtpError(true);
        Toast.show({
          type: 'error',
          text1: responseVerifyAadharOtp?.message,
          position: 'top',
          topOffset: heightPixel(70),
        });
        // switch (responseVerifyAadharOtp?.data?.statusCode) {
        //   case 101:
        //     Toast.show({
        //       type: 'error',
        //       text1: t('aadharDetails.verifyOtpError101'),
        //       position: 'top',
        //       topOffset: heightPixel(70),
        //     });
        //     break;
        //   case 102:
        //     Toast.show({
        //       type: 'error',
        //       text1: t('aadharDetails.verifyOtpError102'),
        //       position: 'top',
        //       topOffset: heightPixel(70),
        //     });
        //     break;
        //   case 105:
        //     Toast.show({
        //       type: 'error',
        //       text1: t('aadharDetails.verifyOtpError105'),
        //       position: 'top',
        //       topOffset: heightPixel(70),
        //     });
        //     break;
        //   case 402:
        //     Toast.show({
        //       type: 'error',
        //       text1: responseVerifyAadharOtp?.message,
        //       position: 'top',
        //       topOffset: heightPixel(70),
        //     });
        //     break;
        // }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseVerifyAadharOtp]);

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
    if (responseSendAadharOtp?.statusCode === 200 && !startTimer) {
      setTimer(RESEND_TIMER);
      setErrorMessage('');
      setOtpError(false);
      setOtp('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseSendAadharOtp]);

  // useEffect(() => {
  //   return () => {
  //     consoleDebug({ tag: `${TAG}: Cleanup Function` });
  //     dispatch(clearRpAadharOtpData());
  //     setTimer(RESEND_TIMER);
  //   };
  // }, [dispatch]);

  useEffect(() => {
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      // Only reset the timer here but do not clear the Redux state
      setTimer(RESEND_TIMER);
      // Dispatch clear only if you are certain it won't be needed later
      // dispatch(clearRpAadharOtpData());
    };
  }, [dispatch]);

  const onPressContinue = () => {
    //navigation.navigate('ScreenRpAadhaarConfirmation', {
    //  data: responseVerifyAadharOtp?.data,
    //  closeScreen: closeScreen,0
    //});
    //return;
    if (otp?.length === 6) {
      dispatch(
        verifyAadharOtp({
          aadhaarNo: aadharNumber,
          otp: otp,
          requestId: responseSendAadharOtp?.data?.requestId ?? '',
        }),
      );
    } else {
      setOtpError(true);
      setErrorMessage(t('rpOtp.errorOtpIncomplete'));
    }
  };

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <View style={styles.partnerLogoWrapper}>
            <PartnerLogoHeader />
          </View>
          {isLoadingSendAadharOtp ? (
            <ActivityIndicator
              size={'large'}
              color={colors.primary.pinkRed}
              style={styles.loaderStyle}
            />
          ) : (
            <ScrollView>
              <View>
                <View style={styles.subContainer}>
                  <Text style={styles.textLabel1}>{t('rpOtp.enterOtp')}</Text>
                  <Text style={styles.textLabel2}>
                    {t('rpOtp.otpSentToAadhar2')}
                    <Text style={[styles.textLabel2, styles.customColorBlue]}>
                      {maskString(aadharNumber)}
                    </Text>
                  </Text>
                </View>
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
                      onPress={() =>
                        dispatch(sendAadharOtp({ aadhaarNo: aadharNumber }))
                      }>
                      <Text
                        style={
                          startTimer
                            ? [styles.resentOtpStyle, styles.disableColor]
                            : styles.resentOtpStyle
                        }>
                        {t('rpOtp.resentOtp')}
                      </Text>
                    </TouchableOpacity>
                    <Text style={styles.timerStyle}>{`${t(
                      'rpOtp.zeroes',
                    )}${timerLabel}`}</Text>
                  </View>
                </View>
              </View>
            </ScrollView>
          )}
          <If condition={!isLoadingSendAadharOtp}>

            <View style={styles.buttonWrapper}>

              <CustomButton
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                isLoading={isLoadingVerifyOtp}
                title={t('rpDocReadyInfo.continueLabel')}
                buttonColor={colors.primary.buttonGreenNew}
                buttonWidth="85%"
                handleButtonPress={onPressContinue}
              />
              <View style={styles.btnContainer2}>
                <GoBackButton navigation={navigation} />
              </View>
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => navigation.goBack()}>
                <Text style={styles.buttonTextStyle}>
                  {t('rpOtp.noButtonLabel')}
                </Text>
              </TouchableOpacity>
            </View>
          </If>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenRpAadhaarOtp;

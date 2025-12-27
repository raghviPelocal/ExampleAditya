import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import ComponentOtpView from '@components/ComponentOtpView';
import { useLocale } from '@hooks/global/useLocale';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import CustomModal from '@components/CustomModal';
import getStyles from './style';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import { consoleDebug } from '@utils/deviceUtils';
import {
  clearRpEmailOtpData,
  resendRpEmailOtp,
  verifyRpEmailOtp,
} from './Redux/sliceRpEmailOtp';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import { Loader } from '@components/Loader';
import GoBackButton from '@components/GoBackButton';
import { ToastError } from '@utils/ToastUtil';

const RESEND_TIMER = 60;

const TAG = 'ScreenRpEmailOtp';

const ScreenRpEmailOtp = ({ navigation, route }) => {
  const email = route?.params?.email || '';
  const [otp, setOtp] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [startTimer, setStartTimer] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const timerLabel = timer < 10 ? `0${timer}` : timer;

  const dispatch = useDispatch();

  const { emailOtpVerifyData, resendEmailOtpData, isLoading, isLoadingResend } =
    useSelector((state: rootState) => state.reducerRpEmailOtp);

  useEffect(() => {
    if (emailOtpVerifyData?.data?.status) {
      setModalVisible(true);
    } else {
      setOtpError(true);
      switch (emailOtpVerifyData?.data?.responseCode) {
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
  }, [emailOtpVerifyData]);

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

  // useEffect(() => {
  //   if (resendEmailOtpData?.data?.status) {
  //     setTimer(RESEND_TIMER);
  //     setErrorMessage('');
  //     setOtpError(false);
  //     setOtp('');
  //   }
  // }, [resendEmailOtpData]);

  useEffect(() => {
    if (resendEmailOtpData?.data?.status) {
      setTimer(RESEND_TIMER);
      setErrorMessage('');
      setOtpError(false);
      setOtp('');
    } else {
      if (resendEmailOtpData?.message) {
        ToastError(resendEmailOtpData.message);
      }
    }
  }, [resendEmailOtpData]);


  useEffect(() => {
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      dispatch(clearRpEmailOtpData());
      setTimer(RESEND_TIMER);
    };
  }, [dispatch]);

  const onPressContinue = () => {
    if (otp?.length === 6) {
      const otpRegex = /^(?!0)\d{6}$/;
      const isValidOtp = otpRegex.test(otp);
      if (isValidOtp) {
        const verifyOtpRequestBody = {
          email: email,
          otp: Number(otp),
        };
        dispatch(verifyRpEmailOtp(verifyOtpRequestBody));
      } else {
        setOtpError(true);
        setErrorMessage(t('rpOtp.errorOtpInvalid'));
      }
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
          <View style={styles.subContainer}>
            <Text style={styles.textLabel1}>{t('rpOtp.enterOtp')}</Text>
            <Text style={styles.textLabel2}>
              {t('rpOtp.otpSentLabel')}
              <Text style={[styles.textLabel2, styles.customColorGreen]}>
                {email}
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
                onPress={() => dispatch(resendRpEmailOtp(email))}>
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
          <View style={styles.buttonWrapper}>
            <View style={styles.buttonMarginBottom}>
              <CustomButton
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                title={t('rpDocReadyInfo.continueLabel')}
                buttonColor={colors.primary.buttonGreenNew}
                buttonWidth="85%"
                isLoading={isLoading}
                handleButtonPress={onPressContinue}
              />
            </View>
            <GoBackButton navigation={navigation} />
            <TouchableOpacity
              style={styles.buttonStyle}
              onPress={() => navigation.goBack()}>
              <Text style={styles.buttonTextStyle}>
                {t('rpOtp.noButtonLabel')}
              </Text>
            </TouchableOpacity>
          </View>
          <CustomModal
            visible={modalVisible}
            onClose={() => {
              setModalVisible(false);
              setTimeout(() => {
                navigation.replace('ScreenBusinessLocation');
              }, 250);
            }}
            modalText={t('rpOtp.emailVerified')}
          />
          <Loader show={isLoadingResend} />
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenRpEmailOtp;

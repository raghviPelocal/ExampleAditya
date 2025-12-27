import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import ComponentOtpView from '@components/ComponentOtpView';
import {useLocale} from '@hooks/global/useLocale';
import CustomModal from '@components/CustomModal';
import getStyles from './style';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {consoleDebug} from '@utils/deviceUtils';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import LogoHeader from '@components/LogoHeader';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import {
  clearCEEmailOtpData,
  resendCEEmailOtp,
  verifyCEEmailOtp,
} from './Redux/sliceCEEmailOtp';
import {Loader} from '@components/Loader';

const RESEND_TIMER = 60;

const TAG = 'EmailOtpScreen';

const EmailOtpScreen = ({navigation, route}) => {
  const {email = ''} = route?.params || '';
  const [otp, setOtp] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [startTimer, setStartTimer] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const timerLabel = timer < 10 ? `0${timer}` : timer;

  const dispatch = useDispatch();

  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {
    ceEmailOtpVerifyData,
    resendCEEmailOtpData,
    isLoading,
    isLoadingResend,
  } = useSelector((state: rootState) => state.reducerCEEmailOtp);

  useEffect(() => {
    if (ceEmailOtpVerifyData?.data?.status) {
      setModalVisible(true);
    } else {
      setOtpError(true);
      switch (ceEmailOtpVerifyData?.data?.responseCode) {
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
  }, [ceEmailOtpVerifyData]);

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
    if (resendCEEmailOtpData?.data?.status) {
      setTimer(RESEND_TIMER);
      setErrorMessage('');
      setOtpError(false);
    }
  }, [resendCEEmailOtpData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `${TAG}: Cleanup Function`});
      dispatch(clearCEEmailOtpData());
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
          email: email,
          otp: Number(otp),
          lead_id: ceLeadDataId,
        };
        dispatch(verifyCEEmailOtp(verifyOtpRequestBody));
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
          <LogoHeader
            title={t('rpEmailVerification.emailDetails')}
            navigation={navigation}
            canGoBack={true}
          />
          <ScrollView bounces={false} keyboardShouldPersistTaps="always">
            {/* <View style={styles.subContainer}>
              <Text style={styles.textLabel1}>{t('rpOtp.enterOtp')}</Text>
              <Text style={styles.textLabel2}>
                {t('rpOtp.otpSentLabel')}
                <Text style={[styles.textLabel2, styles.customColorGreen]}>
                  {email}
                </Text>
              </Text>
            </View> */}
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
                  onPress={() => {
                    const resendEmailReqBody = {
                      email: email,
                      lead_id: ceLeadDataId,
                    };
                    dispatch(resendCEEmailOtp(resendEmailReqBody));
                  }}>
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
          </ScrollView>
          <BackNextButtonFooter
            nextButtonClick={onPressContinue}
            isLoading={isLoading}
          />
          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => navigation.goBack()}>
            <Text style={styles.buttonTextStyle}>
              {t('rpOtp.noButtonLabel')}
            </Text>
          </TouchableOpacity>
          <CustomModal
            visible={modalVisible}
            onClose={() => {
              setModalVisible(false);
              setTimeout(() => {
                navigation.replace('PanScreen');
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

export default EmailOtpScreen;

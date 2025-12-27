import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
  ActivityIndicator, Platform
} from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import getStyles from './style';
import { useTheme } from '@hooks/global/useTheme';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import ComponentOtpView from '@components/ComponentOtpView';
import { useLocale } from '@hooks/global/useLocale';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import CustomModal from '@components/CustomModal';
import { useDispatch, useSelector } from 'react-redux';
import { Configs } from '@services/network/Config';
import { makePostRequest } from '@services/network/interceptor';
import {
  clearRpPhoneOtpData,
  refreshRpCaptcha,
  verifyRpOtp,
} from './Redux/sliceRpPhoneOtp';
import { rootState } from '@services/redux/rootState';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import { consoleDebug, screen } from '@utils/deviceUtils';
import { postDistributionType } from '../ScreenDistributionType/Redux/sliceRpDistributionType';
import { DISTRIBUTION_TYPE_OPTIONS } from '../ScreenDistributionType/Constants/constants';
import { Loader } from '@components/Loader';
import CustomEmptyModal from '@components/CustomEmptyModal';
import { Images } from '@assets/Images';
import { Card } from '@rneui/base';
import CustomInputField from '@components/CustomInputField';
import { ScrollView } from 'react-native';
import {
  clearRpPhoneVerificationData,
  fetchOtp,
} from '../ScreenRpPhoneVerification/Redux/slicePhoneVerification';
import { ToastError } from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';

const RESEND_TIMER = 60;

const TAG = 'ScreenRpPhoneOtp';

interface ChangeRpJourneyResponse {
  statusCode: number;
  message: string;
  data: any[]; 
}

//TODO Captcha Code needs to be looked again and Error Messages Handling needs to be fixed __ Abhinav

const ScreenRpPhoneOtp = ({ navigation, route }) => {
  const mobileNumber = route?.params?.mobile;
  const company_type = route?.params?.company_type;
  const [otp, setOtp] = useState<string>('');
  const [captcha, setCaptcha] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<boolean>(false);
  const [captchaError, setCaptchaError] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [startTimer, setStartTimer] = useState<boolean>(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const timerLabel = timer < 10 ? `0${timer}` : timer;
  const [showContinueJourneyModal, setShowContinueJourneyModal] =
    useState(false);
  const dispatch = useDispatch();

  const { otpVerifyData, verifyingOtp, isLoadingCaptcha, captchaData } =
    useSelector((state: rootState) => state.reducerRpPhoneOtp);

  const { otpData, isLoading } = useSelector(
    (state: rootState) => state.reducerPhoneVerification,
  );

  const { captchaImage } = useSelector(
    (state: rootState) => state.reducerPhoneVerification,
  );

  useEffect(() => {
    if (captchaData?.data?.status) {
      setCaptcha('');
    }
  }, [captchaData]);

  useEffect(() => {
    if (!isKeyboardOpen) {
      scrollRef?.current?.scrollTo({ x: 0, y: 0, animated: true });
    }
  }, [isKeyboardOpen]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardOpen(true);
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardOpen(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    if (otpVerifyData) {
      // console.log('otpVerifyData------->>',otpVerifyData);
      if (otpVerifyData?.data?.status) {
        if ((otpVerifyData?.data?.userInfo?.completed_steps ?? 0) > 1) {
          setShowContinueJourneyModal(true);
        } else {
          setModalVisible(true);
        }
        const distributionTypeRequestBody = {
          distribution_type: DISTRIBUTION_TYPE_OPTIONS.REFERRAL_PARTNER,
          company_type: company_type,
        };
        setTimeout(() => {
          dispatch(postDistributionType(distributionTypeRequestBody)); // Distribution Type Api called after verifying mobile otp
        }, 500);
      } else {
        ToastError(otpVerifyData?.data?.message ?? 'Otp or Captcha is wrong.');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpVerifyData]);

  useEffect(() => {
    if (otp?.length === 6) {
      Keyboard.dismiss();
    } else {
      setOtpError(false);
      setErrorMessage('');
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
    if (otpData?.data?.status) {
      setTimer(RESEND_TIMER);
      setErrorMessage('');
      setOtpError(false);
      setOtp('');
      setCaptcha('');
      setCaptchaError('');
      dispatch(clearRpPhoneVerificationData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpData]);

  useEffect(() => {
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      dispatch(clearRpPhoneOtpData());
      setTimer(RESEND_TIMER);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPressContinue = () => {
    if (otp?.length === 6 && captcha) {
      const otpRegex = /^\d{6}$/;
      const isValidOtp = otpRegex.test(otp);
      if (isValidOtp) {
        const verifyOtpRequestBody = {
          mobile: mobileNumber,
          otp: otp,
          captcha: captcha,
        };
        dispatch(verifyRpOtp(verifyOtpRequestBody));
      } else {
        setOtpError(true);
        setErrorMessage(t('rpOtp.errorOtpInvalid'));
      }
    } else {
      setOtpError(true);
      if (otp?.length !== 6 && !captcha) {
        setErrorMessage(t('rpOtp.errorOtpIncomplete'));
        setCaptchaError('Please Enter Captcha');
      } else if (!captcha) {
        setCaptchaError('Please Enter Captcha');
      } else {
        setErrorMessage(t('rpOtp.errorOtpIncomplete'));
      }
    }
  };

  const numberLabel = `+91 ${mobileNumber
    ?.toString()
    .slice(0, 5)} ${mobileNumber?.toString().slice(5, 10)}`;

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <View style={styles.partnerLogoWrapper}>
            <PartnerLogoHeader />
          </View>
          <ScrollView
            style={styles.mainContainer}
            showsVerticalScrollIndicator={false}
            ref={scrollRef}
            keyboardShouldPersistTaps="handled">
            <View style={{ height: screen.h * 0.89 }}>
              <View style={styles.subContainer}>
                {/* <Text style={styles.textLabel1}>{t('rpOtp.enterOtp')}</Text> */}
                <Text style={styles.textLabel2}>{`${t(
                  'rpOtp.otpSentLabel',
                )}${numberLabel}`}</Text>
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
                    onPress={() => {
                      const requestBody = {
                        mobile: mobileNumber,
                        whatsapp_notification: true,
                        access_from: Platform.OS === 'android' ? 'android' : 'ios',

                      };
                      dispatch(fetchOtp(requestBody));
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
                <Card containerStyle={styles.cardStyle}>
                  <View style={styles.cardSubWrapper}>
                    <Image
                      source={{
                        uri: `data:image/jpeg;base64,${captchaImage}`,
                      }}
                      style={styles.captchaImgStyle}
                      resizeMode="contain"
                    />
                    {!isLoadingCaptcha ? (
                      <TouchableOpacity
                        onPress={() =>
                          dispatch(refreshRpCaptcha(mobileNumber))
                        }>
                        <Image
                          source={Images.reloader}
                          style={styles.loaderStyle}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    ) : (
                      <ActivityIndicator
                        size="small"
                        style={styles.indicator}
                        color={colors.primary.pinkRed}
                      />
                    )}
                  </View>
                  <CustomInputField
                    placeHolder={'Enter Captcha'}
                    value={captcha}
                    setValue={setCaptcha}
                    error={captchaError}
                    onFocus={() => setCaptchaError('')}
                  />
                </Card>
              </View>
            </View>
          </ScrollView>
          <View style={styles.buttonWrapper}>
          <View style={styles.buttonMarginBottom}>
          <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('rpDocReadyInfo.continueLabel')}
              buttonColor={colors.primary.buttonGreenNew}
              buttonWidth="85%"
              isLoading={verifyingOtp}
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
                navigation.replace('ScreenRpEmailVerification');
                return;
              }, 250);
            }}
            modalText={t('rpOtp.mobileVerified')}
            modalButtonTitle=""
          />
          <Loader show={isLoading} />
        </SafeAreaView>
      </TouchableWithoutFeedback>
      <CustomEmptyModal visible={showContinueJourneyModal}>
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
                setShowContinueJourneyModal(false);
                setTimeout(() => {
                  switch (otpVerifyData?.data?.userInfo?.completed_steps) {
                    case 1:
                      navigation.replace('ScreenRpEmailVerification');
                      break;
                    case 2:
                      navigation.replace('ScreenBusinessLocation');
                      break;
                    case 3:
                      navigation.replace('ScreenPanDetails');
                      //move Business Location
                      break;
                    case 4:
                      navigation.replace('ScreenRpAadharDetails');
                      //move Pan Verified
                      break;
                    case 5:
                      navigation.replace('ScreenCreditScore');
                      //move Aadhar Verified
                      break;
                    case 6:
                      navigation.replace('ScreenUploadSelfie');
                      //move Cibil Fetched
                      break;
                    case 7:
                      navigation.replace('ScreenBankAccountVerification');
                      //move Profile Uploaded
                      break;
                    case 8:
                      navigation.replace('TermsScreen');
                      //move Bank Verified
                      break;
                    case 9:
                      navigation.replace('SignedDocScreen', {
                        refId:
                          otpVerifyData?.data?.userInfo?.esign_reference_id ??
                          0,
                        docket_id: otpVerifyData?.data?.userInfo?.docket_id,
                        document_id: otpVerifyData?.data?.userInfo?.document_id,
                      });
                      break;
                      case 10:
                      navigation.replace('QuestionFormScreen');
                      break;
                    case 11:
                      navigation.replace('LoadingAndSuccessScreen');
                      //navigation.navigate('LoadingAndSuccessScreen');
                      //E-Sign Completed
                      break;
                  }
                  return;
                }, 250);
              }}
              buttonHeight={screen.h * 0.06}
              customButtonTextStyle={styles.modalButtonTextStyle}
            />
            <View style={styles.spacer} />
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('rpOtp.continueModalCTA2')}
              buttonWidth="100%"
              buttonColor={colors.primary.buttonPurple}
              handleButtonPress={async () => {
                setShowContinueJourneyModal(false);

                try {
                  const payload = { journey: 'new' };

                  const response = await makePostRequest<ChangeRpJourneyResponse>(
                    Configs.rpOnboarding.mobile.changeRpJourney,
                    payload
                  );
                  if (response.data.statusCode === 200) {
                    console.log('Success', response.data.message);
                  } else {
                    console.log('Failure', response.data.message || 'Could not update journey');
                  }
                } catch (err) {
                  console.error('Change Journey API Error:', err);
                }

                setTimeout(() => {
                  navigation.replace('ScreenRpEmailVerification');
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

export default ScreenRpPhoneOtp;

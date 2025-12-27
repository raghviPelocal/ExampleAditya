import {
  View,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  BackHandler,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {consoleDebug, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
// import Checkbox from '@components/Checkbox';
import {useLocale} from '@hooks/global/useLocale';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearRpEmailVerifyData,
  fetchRpEmailOtp,
} from './Redux/sliceRpEmailVerification';
import {rootState} from '@services/redux/rootState';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import GoBackButton from '@components/GoBackButton';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ToastError } from '@utils/ToastUtil';

const TAG = 'ScreenRpEmailVerification';

const ScreenRpEmailVerification = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [email, setEmail] = useState<string>('');
  // const [checkSelected, setCheckSelected] = useState<boolean>(true);
  const [emailError, setEmailError] = useState<string>('');
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const {otpDataRpEmail, isLoadingRpEmail} = useSelector(
    (state: rootState) => state.reducerRpEmailVerification,
  );

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  // useEffect(() => {
  //   console.log('otpDataRpEmail------->>>',otpDataRpEmail);
  //   if (otpDataRpEmail?.data?.status) {
  //     navigation.navigate('ScreenRpEmailOtp', {email: email.trim()});
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [otpDataRpEmail]);
  useEffect(() => {
    if (otpDataRpEmail?.data?.status) {
      navigation.navigate('ScreenRpEmailOtp', { email: email.trim() });
    } else if (otpDataRpEmail?.data?.status === false) {
      ToastError(
        otpDataRpEmail?.message ??
          'Something went wrong. Please try again after some time.',
      );
    }
  }, [otpDataRpEmail]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `${TAG}: Cleanup Function`});
      dispatch(clearRpEmailVerifyData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPressContinue = () => {
    const isValidEmail = validateEmail();
    if (isValidEmail) {
      const emailReqBody = {
        email: email.trim(),
        newsletter: true, //TODO This will be updated later when subscription letter will be discussed
      };
      dispatch(fetchRpEmailOtp(emailReqBody));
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
          <View style={styles.partnerLogoContainer}>
            <PartnerLogoHeader />
          </View>
          <View style={styles.headerContainer}>
            <Text style={styles.text1}>
              {t('rpEmailVerification.headerText1')}
              <Text style={styles.text3}>
                {t('rpEmailVerification.headerText2')}
              </Text>
              <Text style={styles.text1}>
                {t('rpEmailVerification.headerText3')}
              </Text>
            </Text>
            <Text style={styles.text2}>
              {t('rpEmailVerification.headerText4')}
            </Text>
          </View>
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
              />
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}
            </View>
            {/* <View style={styles.numberContainer}>
              <Checkbox
                title={t('rpEmailVerification.subscriptionText')}
                isSelected={checkSelected}
                setSelected={setCheckSelected}
                containerStyle={styles.checkBoxStyle}
                titleStyle={styles.customMargin}
              />
            </View> */}
          </View>
          <View style={styles.footerContainer}>
           
            <View style={styles.btnContainer}>
              <CustomButton
                title={'Continue'}
                isLoading={isLoadingRpEmail}
                buttonWidth={screen.w * 0.85}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.buttonGreenNew}
                handleButtonPress={onPressContinue}
              />
            </View>
            <View>
            </View>
            <GoBackButton navigation={navigation} />
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenRpEmailVerification;

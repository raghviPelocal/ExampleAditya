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
import {heightPixel, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
import {useLocale} from '@hooks/global/useLocale';
import Checkbox from '@components/Checkbox';
import {Images} from '@assets/Images';
import {RadioButtonProps, RadioGroup} from 'react-native-radio-buttons-group';
import {AadharRadioButtonsData} from '@screens/LeadGeneration/ScreenNewLead/Constants/constants';
import If from '@components/If';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  clearRpAadharOtpData,
  clearInitiateAadhar,
  sendAadharInitiate,
  sendAadharOtp,
  sendKycStatus,
  sentKycStatus,
} from './Redux/sliceRpAadharDetails';
import Toast from 'react-native-toast-message';
import {ToastError} from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';


const ScreenRpAadharDetails = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [aadharNumber, setAadharNumber] = useState<string>('');
  const [checkSelected, setCheckSelected] = useState<boolean>(false);
  const [aadharError, setAadharError] = useState<string>('');
  const radioButtons: RadioButtonProps[] = useMemo(
    () => AadharRadioButtonsData,
    [],
  );
  const [selectedRadioId, setSelectedRadioId] = useState<string>('0');
  const dispatch = useDispatch();
  const {
    isLoadingInitiateAadhar,
    responseInitiateAadhar,
    isLoadingSendAadharOtp,
    responseSendAadharOtp,
    isKycStatusLoading,
    responseKycStatus,
    errorKycStatus,
  } = useSelector((state: rootState) => state.reducerRpAdhaarDetails);

  useEffect(() => {
    if (errorKycStatus) {
      ToastError(errorKycStatus);
    }
  }, [errorKycStatus]);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  const onVerificationStatus = () => {
    //navigation.goBack();
    //setTimeout(() => {
    dispatch(sendKycStatus());
    //  }, 500);
  };

  useEffect(() => {
    if (responseKycStatus) {
      navigation.replace('ScreenRpAadhaarConfirmation', {
        data: {...responseKycStatus?.data},
        closeScreen: () => {},
      });
      //dispatch(sentKycStatus(undefined));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseKycStatus]);
  useEffect(() => {
    dispatch(clearInitiateAadhar()); // ✅ Clears stale data
    dispatch(clearRpAadharOtpData());
    dispatch(sentKycStatus(undefined));
    setAadharNumber('');
    setAadharError('');
  }, []);

  // useEffect(() => {
  //   if (responseInitiateAadhar) {
  //     navigation.navigate('WebViewScreen', {
  //       content: responseInitiateAadhar.data,
  //       onVerificationStatus: onVerificationStatus,
  //     });
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [responseInitiateAadhar]);

  useEffect(() => {
    if (selectedRadioId === '0' && responseInitiateAadhar) {
      navigation.navigate('WebViewScreen', {
        content: responseInitiateAadhar.data,
        onVerificationStatus: onVerificationStatus,
      });
      dispatch(clearInitiateAadhar()); // remove later
    }
  }, [responseInitiateAadhar, selectedRadioId]);

  useEffect(() => {
    if (
      selectedRadioId === '1' &&
      responseSendAadharOtp?.statusCode === 200 &&
      responseSendAadharOtp
    ) {
      if (responseSendAadharOtp?.data?.statusCode) {
        Toast.show({
          type: 'error',
          text1: responseSendAadharOtp?.message,
          position: 'top',
          topOffset: heightPixel(70),
        });
        dispatch(clearRpAadharOtpData());
      }
      if (!responseSendAadharOtp?.data?.statusCode) {
        navigation.navigate('ScreenRpAadhaarOtp', {
          aadharNumber: aadharNumber.replace(/\s+/g, ''),
        });
      }
    }
  }, [responseSendAadharOtp]);

  const {translate: t} = useLocale();
  const disabled = checkSelected;

  // Function to format Aadhar number with whitespace after every 4 characters
  const formatAadharNumber = (input: string) => {
    return input
      .replace(/\s+/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim();
  };

  const handlePress = () => {
    if (selectedRadioId === '1') {
      // Check if Aadhar number is empty
      if (!aadharNumber.trim()) {
        setAadharError(t('aadharDetails.enterAadharError'));
        return;
      }
      // Check if Aadhar number has 12 digits
      if (aadharNumber.replace(/\s+/g, '').length !== 12) {
        setAadharError(t('aadharDetails.sendOtpError106'));
        return;
      }
      const aadharRegex = /^[2-9]{1}[0-9]{3}\s[0-9]{4}\s[0-9]{4}$/;
      if (!aadharRegex.test(aadharNumber)) {
        setAadharError(t('aadharDetails.sendOtpError102'));
        return;
      }
      dispatch(sendAadharOtp({aadhaarNo: aadharNumber.replace(/\s+/g, '')}));
      dispatch(sentKycStatus(undefined));
    }

    //e-Kyc
    else {
      dispatch(sendAadharInitiate());
    }
  };

  useEffect(() => {
    setAadharNumber('');
    dispatch(sentKycStatus(undefined));
    dispatch(clearRpAadharOtpData());
    setAadharError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRadioId]);

  useEffect(() => {
    return () => {
      dispatch(clearRpAadharOtpData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>{t('aadharDetails.headingVerify')}</Text>
          <Text style={styles.text2}>{t('aadharDetails.subHeading')}</Text>
        </View>
        <View style={styles.flex}>
          <View style={styles.numberContainer}>
            <View style={styles.mt20}>
              <Text style={styles.inputHeader}>
                {t('aadharDetails.radioHeading')}
              </Text>
              <View style={styles.radioContainer}>
                <RadioGroup
                  radioButtons={radioButtons}
                  onPress={setSelectedRadioId}
                  selectedId={selectedRadioId}
                  layout="column"
                  labelStyle={[styles.inputHeader, styles.radioLabel]}
                  containerStyle={styles.mt10}
                />
                <Text style={styles.kycNote}>
                  {t('aadharDetails.radioNote')}
                </Text>
              </View>
            </View>
            <If condition={selectedRadioId === '1'}>
              <CustomInputField
                inputHeader={t('aadharDetails.enterAadhaar')}
                placeHolder={t('aadharDetails.enterAadhaar')}
                value={formatAadharNumber(aadharNumber)}
                setValue={text => {
                  setAadharNumber(formatAadharNumber(text));
                }}
                maxLength={14} // Adjusted for the whiteSpaces
                onFocus={() => {
                  setAadharError('');
                }}
                error={aadharError}
                keyboardType="number-pad"
              />
            </If>
          </View>
        </View>
        <View style={styles.footerContainer}>
          <Checkbox
            title={t('aadharDetails.checkText')}
            isSelected={checkSelected}
            setSelected={setCheckSelected}
            containerStyle={styles.checkBoxStyle}
            titleStyle={styles.text6}
            checkedBox={Images.greenChecked}
            uncheckedBox={Images.greenUnchecked}
          />
         <View style={styles.btnContainer}>
            <CustomButton
              title={t('aadharDetails.continue')}
              buttonWidth={screen.w * 0.85}
              isLoading={
                selectedRadioId === '0'
                  ? isLoadingInitiateAadhar
                  : isLoadingSendAadharOtp || isKycStatusLoading
              }
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              disabled={!disabled}
              handleButtonPress={handlePress}
            />
          </View>
          <View style={styles.btnContainer2}>
            <GoBackButton navigation={navigation} />
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default ScreenRpAadharDetails;
import {
  View,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
// import Checkbox from '@components/Checkbox';
import {SheetManager} from 'react-native-actions-sheet';
import Config from 'react-native-config';
import {PARTNER_TYPE_OPTIONS} from '../ScreenPartnerType/Constants/constants';
import GoBackButton from '@components/GoBackButton';

const ScreenRpPhoneVerification = ({navigation, route}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [mobileNumberError, setMobileNumberError] = useState<string>('');
  // const [checkSelected, setCheckSelected] = useState<boolean>(true);
  const company_type =
    route?.params?.company_type || PARTNER_TYPE_OPTIONS.INDIVIDUAL_PROPRIETOR;

  useEffect(() => {
    if (mobileNumber.length === 10 && /^[6-9]/.test(mobileNumber)) {
      setMobileNumberError('');
    }
  }, [mobileNumber]);

  const onPressContinue = () => {
    const isValidMobileNumber = validateMobileNumber(mobileNumber);

    if (isValidMobileNumber) {
      SheetManager.show('tncRpPhoneVerification-sheet', {
        payload: {
          mobNumber: Number(mobileNumber),
          company_type,
          whatsapp_notification: true, //TODO This will be updated later when whatsapp notification will be discussed
        },
      });
    }
  };

  const validateMobileNumber = number => {
    if (!number) {
      setMobileNumberError('Please enter 10-digits mobile number.');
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

  const onPressTnC = () => {
    navigation.navigate('WebViewScreen', {
      url: Config.TNC_URL,
    });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>
            {'Let us '}
            <Text style={styles.text3}>{'verify '}</Text>
            <Text style={styles.text1}>{'your mobile number'}</Text>
          </Text>
          <Text style={styles.text2}>
            {'To reduce your data entry efforts & faster onboarding'}
          </Text>
        </View>
        <View style={styles.flex}>
          <View style={styles.numberContainer}>
            <CustomInputField
              inputHeader={'Mobile Number'}
              placeHolder={'Enter your Mobile Number'}
              value={mobileNumber}
              setValue={setMobileNumber}
              keyboardType={'number-pad'}
              maxLength={10}
              onFocus={() => setMobileNumberError('')}
              showPrefix={true}
              autoFocus
            />
            {mobileNumberError ? (
              <Text style={styles.errorText}>{mobileNumberError}</Text>
            ) : null}
          </View>
          {/* <View style={styles.numberContainer1}>
            <Checkbox
              title={'Enable ABHFL notifications on WhatsApp'}
              isSelected={checkSelected}
              setSelected={setCheckSelected}
            />
          </View> */}
        </View>
        <View style={styles.footerContainer}>
          <TouchableOpacity style={{paddingBottom:10}} onPress={onPressTnC}>
            <Text style={styles.text4}>
              {'By clicking “Continue” you are agreeing to ABHFL’s '}
              <Text style={styles.text5}>
                {'terms and conditions of usages '}
                <Text style={styles.text4}>{'and '}</Text>
                <Text style={styles.text5}>{'privacy policy'}</Text>
              </Text>
            </Text>
          </TouchableOpacity>
          <View style={styles.btnContainer}>
            <CustomButton
              title={'Continue'}
              buttonWidth={screen.w * 0.85}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={onPressContinue}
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

export default ScreenRpPhoneVerification;

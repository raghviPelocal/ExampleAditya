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
import {heightPixel, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
import {useLocale} from '@hooks/global/useLocale';
import ModalEligibleCibilScore from './Components/ModalEligibleCibilScore';
import {validatePanCard} from '@utils/ValidationUtil';
import {useDispatch, useSelector} from 'react-redux';
import {
  fetchPanDuplication,
  fetchRpPanDetails,
} from './Redux/sliceRpPanDetails';
import {rootState} from '@services/redux/rootState';
import Toast from 'react-native-toast-message';
import Checkbox from '@components/Checkbox';
import {Images} from '@assets/Images';
import Config from 'react-native-config';
import {ToastError} from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';

const ScreenPanDetails = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [panNumber, setPanNumber] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [checkSelected, setCheckSelected] = useState<boolean>(false);
  const [firstNameError, setFirstNameError] = useState<string>('');
  const [panNumberError, setPanNumberError] = useState<string>('');
  //const [lastName, setLastName] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const {
    isLoadingRpPanDetails,
    panDetails,
    checkingPanDuplication,
    panDuplicationData,
  } = useSelector((state: rootState) => state.reducerRpPanDetails);

  useEffect(() => {
    if (panDetails?.statusCode === 200) {
      if (panDetails?.data.statusCode === 101) {
        navigation.navigate('ScreenPanConfirmation', {
          panNumber: panNumber,
          firstName: firstName.trim(),
        });
      } else if (panDetails?.data.statusCode === 402) {
        Toast.show({
          type: 'error',
          text1: 'Pan Service is Down',
          position: 'top',
          topOffset: heightPixel(70),
        });
      } else {
        Toast.show({
          type: 'error',
          text1: panDetails?.message,
          position: 'top',
          topOffset: heightPixel(70),
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panDetails]);

  useEffect(() => {
    // Clear the first name error when the first name is being edited again
    if (firstName.trim() !== '' && firstNameError) {
      setFirstNameError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstName]);

  useEffect(() => {
    // Clear the PAN number error when the PAN number is being edited again
    if (panNumber.trim() !== '' && panNumberError) {
      setPanNumberError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panNumber]);

  const handelNext = () => {
    let firstNameErrorMsg = '';
    let panNumberErrorMsg = '';
    const nameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9]+$/;

    if (firstName === '') {
      firstNameErrorMsg = t('panCardItems.error1');
    } else if (firstName.length < 2) {
      firstNameErrorMsg = t('panCardItems.error2');
    } else if (!nameRegex.test(firstName.trim())) {
      firstNameErrorMsg = t('panCardItems.errorNotValid');
    }

    if (panNumber === '') {
      panNumberErrorMsg = t('panCardItems.error3');
    } else if (!validatePanCard(panNumber)) {
      panNumberErrorMsg = t('panCardItems.error4');
    }

    setFirstNameError(firstNameErrorMsg);
    setPanNumberError(panNumberErrorMsg);

    if (!checkSelected) {
      Toast.show({
        type: 'error',
        text1: 'Please select the checkbox',
        position: 'top',
        topOffset: heightPixel(70),
      });
      return;
    }

    if (!firstNameErrorMsg && !panNumberErrorMsg && checkSelected) {
      dispatch(fetchPanDuplication({pan_number: panNumber}));
      // navigation.navigate('ScreenPanConfirmation', {
      //   panNumber: panNumber,
      //   firstName: firstName.trim(),
      // });
    }
  };

  useEffect(() => {
    if (panDuplicationData?.statusCode === 200) {
      if (!panDuplicationData?.data?.match_found) {
        dispatch(
          fetchRpPanDetails({firstName: firstName, panNumber: panNumber}),
        );
      } else {
        ToastError(
          'PAN number is already registered with us-kindly updated another PAN number to proceed',
        );
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panDuplicationData]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>{t('panDetails.heading')}</Text>
          <Text style={styles.text2}>{t('panDetails.subHeading')}</Text>
        </View>
        <View style={styles.flex}>
          <View style={styles.numberContainer}>
            <CustomInputField
              inputHeader={t('panDetails.enterFName')}
              placeHolder={t('panDetails.enterFName')}
              value={firstName}
              error={firstNameError}
              setValue={setFirstName}
              autoCapitalize={'characters'}
            />
            {/* <CustomInputField
              inputHeader={t('panDetails.enterLName')}
              placeHolder={t('panDetails.enterLName')}
              value={lastName}
              setValue={setLastName}
            /> */}
            <CustomInputField
              inputHeader={t('panDetails.panEnter')}
              placeHolder={t('panDetails.panEnter')}
              error={panNumberError}
              value={panNumber}
              setValue={setPanNumber}
              autoCapitalize={'characters'}
              maxLength={10}
            />
          </View>
          <View style={styles.panContainer}>
            <Text style={styles.text4}>{t('panDetails.whyPan')}</Text>
            <View>
              <View style={styles.flexRow}>
                <Text style={styles.text2}>{t('panDetails.text1')}</Text>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                  <Text style={styles.text5}>
                    {`( ${t('panDetails.checkText')} )`}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.text2}>{t('panDetails.text2')}</Text>
              <Text style={styles.text2}>{t('panDetails.text3')}</Text>
              <Text style={styles.text2}>{t('panDetails.text4')}</Text>
            </View>
          </View>
        </View>
        <View style={styles.footerContainer}>
          <View style={styles.btnContainer}>
            <View style={styles.content}>
              <View style={styles.checkBoxContainer}>
                <Checkbox
                  isSelected={checkSelected}
                  setSelected={setCheckSelected}
                  checkedBox={Images.greenChecked}
                  uncheckedBox={Images.greenUnchecked}
                  // containerStyle={{alignItems: 'flex-end',backgroundColor: 'red'}}
                />
              </View>
              <TouchableOpacity
                style={styles.contentText}
                onPress={() =>
                  navigation.navigate('WebViewScreen', {
                    url: Config.CIBIL_SOFT_PULL_TNC_URL,
                    title: 'Terms and Condition',
                  })
                }>
                <Text style={styles.text2}>
                  {
                    'I hereby authorize ABHFL to receive my credit information from CIBIL (BUREAU). I have read and agree to the detailed terms and conditions available'
                  }
                </Text>
              </TouchableOpacity>
            </View>
            <CustomButton
              title={t('panDetails.continue')}
              buttonWidth={screen.w * 0.85}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={handelNext}
              isLoading={isLoadingRpPanDetails || checkingPanDuplication}
            />
             <View style={styles.btnContainer}>
            <TouchableOpacity onPress={()=> navigation.goBack()}  style={styles.goBackBtnContainer}>
              <Text style={styles.goBackText}>Go Back</Text>
            </TouchableOpacity>
            </View> 
          </View>
        </View>
        <ModalEligibleCibilScore
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
          }}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default ScreenPanDetails;

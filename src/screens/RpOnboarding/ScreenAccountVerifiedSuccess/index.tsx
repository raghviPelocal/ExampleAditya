import {
  View,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  Text,
} from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import { useLocale } from '@hooks/global/useLocale';
import getStyles from './style';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import CustomInputField from '@components/CustomInputField';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearAccountVerificationData,
  postAccountVerification,
} from './Redux/sliceRpAccountVerification';
import { rootState } from '@services/redux/rootState';
import { consoleDebug } from '@utils/deviceUtils';
import { useIsFocused } from '@react-navigation/native';
import CustomModal from '@components/CustomModal';
import { ToastError } from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';

const TAG = 'ScreenAccountVerifiedSuccess';

const ScreenAccountVerifiedSuccess = ({ navigation }) => {
  const isFocused = useIsFocused();
  const { translate: t } = useLocale();
  const [successModalVisible, setSuccessModalVisible] =
    useState<boolean>(false);
  // const [modalVisible, setModalVisible] = useState<boolean>(false);
  // const [buttonTitle, setButtonTitle] = useState<string>(
  //   t('rpDocReadyInfo.continueLabel'),
  // );
  // const [statusMessage, setStatusMessage] = useState<string>(
  //   'Bank Account Verification in Progress ..',
  // );
  // const [showIndicator, setShowIndicator] = useState<boolean>(true);
  // const [buttonDisable, setButtonDisable] = useState<boolean>(true);
  const [accountHolderName, setAccountHolderName] = useState<string>('');
  const [accountNo, setAccountNo] = useState<string>('');
  const [confirmAccountNo, setConfirmAccountNo] = useState<string>('');
  const [ifscCode, setIfscCode] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [accountNoError, setAccountNoError] = useState<string>('');
  const [ifscCodeError, setIfscCodeError] = useState<string>('');
  // const [count, setCount] = useState<number>(0);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  // const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  // const retryCount = 3;

  const dispatch = useDispatch();
  const { accountVerificationData, isLoading } = useSelector(
    (state: rootState) => state.reducerAccountVerification,
  );
  const {
    responseVerifyAadharOtp,
    responseKycStatus
  } = useSelector((state: rootState) => state.reducerRpAdhaarDetails);
  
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

  // useEffect(() => {
  //   if (
  //     accountVerificationData?.statusCode === 200 &&
  //     accountVerificationData?.data?.statusCode === 101
  //   ) {
  //     setSuccessModalVisible(true);
  //   }
  //   if (
  //     accountVerificationData?.statusCode === 200 &&
  //     accountVerificationData?.data?.statusCode === 110
  //   ) {
  //     ToastError("Account Holder Name doesn't match with name at Bank");
  //   }
  // }, [accountVerificationData]);
  useEffect(() => {
    if (accountVerificationData?.statusCode === 200) {
      if (accountVerificationData?.data?.statusCode === 101) {
        if ((accountVerificationData?.data?.nameMatch ?? 0) >= 80) {
          setSuccessModalVisible(true);
        } else {
          ToastError("Name in bank account and Aadhaar doesn't match, kindly review");
        }
      }
  
      if (accountVerificationData?.data?.statusCode === 110) {
        ToastError("Account Holder Name doesn't match with name at Bank");
      }
    }
  }, [accountVerificationData]);
  
  

  // useEffect(() => {
  //   if (count === 0 && !modalVisible) {
  //     setButtonTitle('Continue');
  //     setShowIndicator(true);
  //     setButtonDisable(true);
  //     setStatusMessage('Bank Account Verification in Progress ..');
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [count, accountVerificationData]);

  // useEffect(() => {
  //   if (accountVerificationData?.statusCode === 200) {
  //     setModalVisible(true);
  //     const accountVerificationRequestBodyFinal = {
  //       account_holder_name: accountHolderName,
  //       account_number: accountNo,
  //       ifsc_code: ifscCode,
  //       request_id: accountVerificationData?.data || '',
  //     };
  //     dispatch(
  //       postAccountVerificationFinal(accountVerificationRequestBodyFinal),
  //     );
  //     intervalRef.current = setInterval(() => {
  //       setCount(prevTries => {
  //         if (
  //           prevTries < retryCount - 1 &&
  //           accountVerificationDataFinal?.statusCode !== 200
  //         ) {
  //           dispatch(
  //             postAccountVerificationFinal(accountVerificationRequestBodyFinal),
  //           );
  //           return prevTries + 1;
  //         } else {
  //           clearInterval(intervalRef.current as any);
  //           if (accountVerificationDataFinal?.statusCode !== 200) {
  //             consoleDebug({tag: `${TAG}: 'API call failed after 3 attempts`});
  //             setButtonDisable(false);
  //             setShowIndicator(false);
  //             setStatusMessage('Bank Account Verification Failed !!');
  //             setButtonTitle('Exit');
  //             dispatch(clearAccountVerificationDataFinal());
  //             dispatch(clearAccountVerificationData());
  //           } else {
  //             //TODO Optimize this logic
  //             setModalVisible(false);
  //             consoleDebug({
  //               tag: `${TAG}: API call succeeded before reaching retry limit`,
  //             });
  //           }
  //           return 0; // Reset count to 0 after the third failed attempt
  //         }
  //       });
  //     }, 10000);

  //     return () => {
  //       if (intervalRef.current) {
  //         clearInterval(intervalRef.current as any);
  //       }
  //     };
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [accountVerificationData]);

  // useEffect(() => {
  //   if (accountVerificationDataFinal?.statusCode === 200) {
  //     consoleDebug({tag: `${TAG}: Success Bank Account Verification`});
  //     clearInterval(intervalRef.current as any);
  //     dispatch(clearAccountVerificationDataFinal());
  //     setCount(0); // Reset tries after successful verification
  //     setModalVisible(false);
  //     setSuccessModalVisible(true);
  //     setButtonDisable(false);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [accountVerificationDataFinal]);

  // const onModalButtonPress = () => {
  //   if (showIndicator) {
  //     setTimeout(() => {
  //       navigation.navigate('TermsScreen');
  //     }, 250);
  //   } else {
  //     setModalVisible(false);
  //   }
  // };

  const isValidName = (name: string) => {
    if (name.trim() === '') {
      setNameError('Required Field');
      return false;
    }
    const nameRegex = /[A-Za-z\s]{1,}[\\.]{0,1}[A-Za-z\s]{0,}$/;
    if (!nameRegex.test(name)) {
      setNameError('Enter a valid name');
      return false;
    }
    setNameError('');
    return true;
  };

  const isValidIfscCode = (code: string) => {
    if (code.trim() === '') {
      setIfscCodeError('Required Field');
      return false;
    }
    const codeRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!codeRegex.test(code)) {
      setIfscCodeError('Enter a valid IFSC code');
      return false;
    }
    setIfscCodeError('');
    return true;
  };

  const isValidAccountNo = (accountNum: string) => {
    if (accountNum.trim() === '') {
      setAccountNoError('Required Field');
      return false;
    }
    if (accountNum.trim() !== confirmAccountNo.trim()) {
      setAccountNoError("Account Number don't Match");
      return false;
    }
    const numRegex = /^[0-9]{9,18}$/;
    if (!numRegex.test(accountNum)) {
      setAccountNoError('Enter a valid account number');
      return false;
    }
    setAccountNoError('');
    return true;
  };

  const onPressContinue = () => {
    const nameValid = isValidName(accountHolderName);
    const accountNoValid = isValidAccountNo(accountNo);
    const ifscCodeValid = isValidIfscCode(ifscCode);

    if (nameValid && accountNoValid && ifscCodeValid) {
      // Fetch the `name` from `responseVerifyAadharOtp`
      const aadhaarName =
      responseVerifyAadharOtp?.data?.name ||
      responseKycStatus?.data?.name ||
      'na';
      const accountVerificationRequestBody = {
        account_holder_name: aadhaarName,
        account_number: accountNo,
        ifsc_code: ifscCode,
      };
      dispatch(postAccountVerification(accountVerificationRequestBody));
    }
  };

  useEffect(() => {
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      dispatch(clearAccountVerificationData());
      // dispatch(clearAccountVerificationDataFinal());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.mainContainer}>
          <View style={styles.partnerLogoWrapper}>
            <PartnerLogoHeader />
          </View>
          <ScrollView
            ref={scrollRef}
            bounces={true}
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}>
            <View style={styles.inputWrapper}>
              <Text style={styles.textStyle2}>
                {t('bankAccountVerification.bankAccountVerify')}
              </Text>
              <Text style={styles.textStyle3}>
                {t('bankAccountVerification.forCreditLabel')}
              </Text>
              <CustomInputField
                inputHeader={t('bankAccountVerification.accountHolderName')}
                value={accountHolderName}
                setValue={setAccountHolderName}
                autoFocus
                placeHolder={`${t('bankAccountVerification.enter')} ${t(
                  'bankAccountVerification.accountHolderName',
                )}`}
                error={nameError}
                autoCapitalize={'characters'}
                onFocus={() => setNameError('')}
              />
              <CustomInputField
                inputHeader={t('bankAccountVerification.accountNo')}
                value={accountNo}
                setValue={setAccountNo}
                placeHolder={`${t('bankAccountVerification.enter')} ${t(
                  'bankAccountVerification.accountNo',
                )}`}
                keyboardType="number-pad"
                error={accountNoError}
                maxLength={18}
                onFocus={() => setAccountNoError('')}
              />
              <CustomInputField
                inputHeader={'Confirm Account Number'}
                value={confirmAccountNo}
                setValue={setConfirmAccountNo}
                placeHolder={`Confirm ${t(
                  'bankAccountVerification.accountNo',
                )}`}
                keyboardType="number-pad"
                error={accountNoError}
                maxLength={18}
                onFocus={() => setAccountNoError('')}
                secureTextEntry
              />
              <CustomInputField
                inputHeader={t('bankAccountVerification.ifscCode')}
                value={ifscCode}
                setValue={setIfscCode}
                placeHolder={`${t('bankAccountVerification.enter')} ${t(
                  'bankAccountVerification.ifscCode',
                )}`}
                error={ifscCodeError}
                autoCapitalize={'characters'}
                maxLength={11}
                onFocus={() => setIfscCodeError('')}
              />
            </View>
          </ScrollView>
          <View style={styles.buttonWrapper}>
            <View style={styles.buttonMarginBottom}>
              <CustomButton
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                isLoading={isLoading}
                title={t('rpDocReadyInfo.continueLabel')}
                buttonColor={colors.primary.buttonGreenNew}
                buttonWidth="85%"
                handleButtonPress={onPressContinue}
              />
            </View>
            <GoBackButton navigation={navigation} />
          </View>
          {/* <View style={styles.buttonWrapper}>
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              isLoading={isLoading}
              title={t('rpDocReadyInfo.continueLabel')}
              buttonColor={colors.primary.buttonGreenNew}
              buttonWidth="85%"
              handleButtonPress={onPressContinue}
            />
            <GoBackButton navigation={navigation} />
          </View> */}
          <CustomModal
            visible={successModalVisible}
            modalText={t('bankAccountVerification.bankAccountVerifySuccess')}
            onClose={() => {
              setSuccessModalVisible(false);
              setTimeout(() => {
                navigation.navigate('TermsScreen');
              }, 250);
            }}
          />
          {/* <Modal animationType="fade" transparent={true} visible={modalVisible}>
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                {showIndicator && (
                  <ActivityIndicator
                    size="large"
                    color={colors.primary.pinkRed}
                    style={styles.indicator}
                  />
                )}
                <Text style={styles.textModal}>{statusMessage}</Text>
                <View style={styles.buttonWrapperModal}>
                  <CustomButton
                    type={CUSTOM_BUTTON_TYPES.DEFAULT}
                    title={buttonTitle}
                    buttonColor={colors.primary.buttonPurple}
                    buttonWidth="90%"
                    buttonHeight={heightPixel(50)}
                    handleButtonPress={onModalButtonPress}
                    disabled={buttonDisable}
                  />
                </View>
              </View>
            </View>
          </Modal> */}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenAccountVerifiedSuccess;

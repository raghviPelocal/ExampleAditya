import {
  BackHandler,
  Keyboard,
  SafeAreaView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearBusinessLocationData,
  fetchBusinessLocation,
  fetchSM,
  postBusinessLocation,
} from './Redux/sliceRpBusinessLocation';
import { rootState } from '@services/redux/rootState';
import { consoleDebug } from '@utils/deviceUtils';
import CustomInputField from '@components/CustomInputField';
import If from '@components/If';
import GoBackButton from '@components/GoBackButton';
import { clearRpAadharOtpData } from '../Aadhaar/ScreenRpAadharDetails/Redux/sliceRpAadharDetails';

const TAG = 'ScreenBusinessLocation';

const ScreenBusinessLocation = ({ navigation }) => {
  const [pinCode, setPinCode] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [empName, setEmpName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [empId, setEmpId] = useState<string>('HF');
  const [empIdError, setEmpIdError] = useState<string>('');
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();

  const dispatch = useDispatch();
  const {
    postBusinessLocationData,
    isPostingBusinessLocation,
    locationValue,
    isLoading,
    fetchSMData, fetchSMError, isFetchingSM
  } = useSelector((state: rootState) => state.reducerRpBusinessLocation);

  const validatePinCode = (code: string) => {
    const codeRegex = /^[1-9]{1}[0-9]{2}\s{0,1}[0-9]{3}$/;
    return codeRegex.test(code);
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (pinCode?.length === 6) {
      if (!validatePinCode(pinCode)) {
        setError('Enter a valid Pincode');
        return;
      }
      Keyboard.dismiss();
      const pinCodeNumber = parseInt(String(pinCode), 10);
      dispatch(fetchBusinessLocation(pinCodeNumber));
    } else {
      setError('');
      setValue('');
    }
  }, [pinCode, dispatch]);

  useEffect(() => {
    const dataCheck = /^HF\d{2}\d{4}$/.test(empId);
    if (!empId) {
      setEmpIdError('Please enter Employee ID');
    } else if (!dataCheck) {
      setEmpIdError(
        'Employee ID must start with 2 alphabets(HF) followed by 6 digits',
      );
      setEmpName('');
    } else {
      setEmpIdError('');
      // const postBusinessRequest = {
      //   business_location: value,
      //   employee_code: empId || '',
      // };
      Keyboard.dismiss();
      dispatch(fetchSM(empId));
    }
  }, [empId, dispatch]);

  useEffect(() => {
    if (locationValue?.statusCode === 200) {
      if (locationValue?.data?.resData?.branchName) {
        setValue(locationValue?.data?.resData?.branchName);
      } else if (locationValue?.data?.resData?.error) {
        setError(locationValue?.data?.resData?.error);
        setValue('');
      }
    }
  }, [locationValue]);

  useEffect(() => {
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      dispatch(clearBusinessLocationData());
    };
  }, [dispatch]);

  useEffect(() => {
    if (fetchSMData?.statusCode === 200) {
      setEmpName(fetchSMData?.data?.[0]?.name || '');
    } else if (fetchSMError) {
      setEmpName('');
      setEmpIdError('No Data Found.');
    }
  }, [fetchSMData, fetchSMError]);

  useEffect(() => {
    if (postBusinessLocationData?.statusCode === 200) {
      navigation.navigate('ScreenPanDetails');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postBusinessLocationData]);

  const onPressButton = () => {
    Keyboard.dismiss();
    if (!empId) {
      setEmpIdError('Please enter Employee ID');
    } else if (/^HF\d{2}\d{4}$/.test(empId)) {
      const postBusinessRequest = {
        business_location: value,
        employee_code: empId || '',
      };
      dispatch(postBusinessLocation(postBusinessRequest));
      dispatch(clearRpAadharOtpData());
    } else {
      setEmpIdError(
        'Employee ID must start with 2 alphabets(HF) followed by 6 digits',
      );
      return;
    }
  };
  // const onPressButton = () => {
  //   navigation.navigate('ScreenPanDetails');
  // };

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <View style={styles.partnerLogoWrapper}>
            <PartnerLogoHeader />
          </View>
          <View style={styles.subContainer}>
            <Text style={styles.titleStyle}>
              {t('rpBusinessLocation.businessLocationTitle')}
            </Text>
            <Text style={styles.subtitleStyle}>
              {t('rpBusinessLocation.businessLocationContent')}
            </Text>
            <View style={styles.pickerWrapper}>
              <CustomInputField
                inputHeader={t('rpBusinessLocation.enterPin')}
                placeHolder={t('rpBusinessLocation.enterPin')}
                keyboardType="number-pad"
                value={pinCode}
                isLoading={isLoading}
                setValue={setPinCode}
                maxLength={6}
                autoFocus
                error={error}
              />
              <If condition={!!value}>
                <CustomInputField
                  inputHeader={t('rpBusinessLocation.locationLabel')}
                  value={value}
                  editable={false}
                  customInputTextStyle={styles.nonEditableWrapper}
                />
              </If>
              <CustomInputField
                inputHeader={'Employee Id'}
                placeHolder={'HF'}
                value={`${empId}`}
                maxLength={8}
                isLoading={isFetchingSM}
                setValue={setEmpId}
                onFocus={() => setEmpIdError('')}
              />
              <If condition={!!empIdError}>
                <Text style={styles.errorText}>{empIdError}</Text>
              </If>
              {/* <CustomInputField
                inputHeader={'Employee Name'}
                value={empName || ''}
                editable={false}
                customInputTextStyle={styles.nonEditableWrapper}
              /> */}
              {/* <If condition={!!error}>
                <Text style={styles.errorText}>{error}</Text>
              </If> */}
              <If condition={!!empName}>
                <CustomInputField
                  inputHeader={'Employee Name'}
                  value={empName || ''}
                  editable={false}
                  customInputTextStyle={styles.nonEditableWrapper}
                />
              </If>
              {/* <If condition={!!fetchSMError}>
                <Text style={styles.errorText}>{fetchSMError}</Text>
              </If>
              <If condition={isFetchingSM}>
                <Text style={styles.loadingText}>{t('common.loading')}</Text>
              </If> */}
            </View>
          </View>
          <View style={styles.buttonWrapper}>
          <View style={styles.buttonMarginBottom}>
          <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('rpBusinessLocation.letsProceed')}
              buttonColor={colors.primary.buttonGreenNew}
              buttonWidth="85%"
              isLoading={isPostingBusinessLocation}
              handleButtonPress={onPressButton}
              disabled={!empName || !value}
            />
          </View>
            <GoBackButton navigation={navigation} />
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenBusinessLocation;

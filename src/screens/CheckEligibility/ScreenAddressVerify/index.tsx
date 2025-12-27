import {
  BackHandler,
  Image,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {Images} from '@assets/Images';
import {Text} from 'react-native';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  clearPostAddressData,
  postAddress,
} from '../ScreenPinCode/Redux/slicePinCode';
import {consoleDebug} from '@utils/deviceUtils';
import {useIsFocused} from '@react-navigation/native';

const TAG = 'ScreenAddressVerify';

const ScreenAddressVerify = ({navigation, route}) => {
  const isFocused = useIsFocused();
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const {
    addressField1 = '',
    addressField2 = '',
    addressField3 = '',
  } = route?.params;

  const concatenatedAddress: string = [
    addressField1.trim(),
    addressField2.trim(),
    addressField3.trim(),
  ]
    .filter(field => field)
    .join(', ');

  const dispatch = useDispatch();
  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );

  const {postAddressData, isLoadingSaveAddress} = useSelector(
    (state: rootState) => state.reducerCEPinCode,
  );

  useEffect(() => {
    if (postAddressData?.statusCode === 200) {
      navigation.navigate('ScreenReqLoanAmount');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postAddressData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `Check Eligibility ${TAG}: Cleanup Function`});
      dispatch(clearPostAddressData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const handlePress = () => {
    const requestBody = {
      lead_id: ceLeadDataId,
      address: concatenatedAddress,
    };
    dispatch(postAddress(requestBody));
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('pinCodeScreen.enterPin')}
          navigation={navigation}
          // canGoBack={true}
        />
        <View style={styles.headerWrapper}>
          <Text style={styles.headerText}>
            {t('pinCodeScreen.yourAddress')}
          </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={Images.editIcon}
              resizeMode="contain"
              style={styles.editIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />
        <View style={styles.addressWrapper}>
          <Image
            source={Images.mapIcon}
            resizeMode="contain"
            style={styles.mapIcon}
          />
          <Text style={styles.addressText}>{concatenatedAddress}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.footer}>
          <BackNextButtonFooter
            nextButtonClick={handlePress}
            isLoading={isLoadingSaveAddress}
          />
        </View>
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenAddressVerify;

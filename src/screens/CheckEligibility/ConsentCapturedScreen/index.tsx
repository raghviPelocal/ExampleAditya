import React, {useEffect, useMemo} from 'react';
import {View, Text, ScrollView, Image} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import {Images} from '@assets/Images';
import {useIsFocused} from '@react-navigation/native';
import {rootState} from '@services/redux/rootState';
import {useSelector} from 'react-redux';
import {ToastInformation} from '@utils/ToastUtil';

const ConsentCapturedScreen = ({navigation}) => {
  const isFocused = useIsFocused();
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const {ceCompletedSteps, ceCibilScore} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );

  useEffect(() => {
    if (isFocused) {
      const timeout = setTimeout(() => {
        if (ceCompletedSteps > 1) {
          switch (ceCompletedSteps) {
            case 2:
              navigation.replace('PanScreen');
              break;
            case 3:
              navigation.replace('ScreenPinCode');
              break;
            case 4:
              navigation.replace('ScreenReqLoanAmount');
              break;
            case 5:
              navigation.replace('ScreenEmploymentType');
              break;
            case 6:
              navigation.replace('ScreenNetMonthSalary');
              break;
            case 7:
              navigation.replace('ScreenMonthlyObligation');
              break;
            case 8:
              navigation.replace('ScreenCeFetchCibil');
              break;
            case 9:
              navigation.replace('ScreenCeFetchCibil', {
                tracking_cibilScore: ceCibilScore,
              });
              break;
            case 10:
              navigation.replace('ScreenCECollectPayment');
              break;
            case 11:
              navigation.replace('ScreenPreSanctionLetter');
              break;
            case 12:
              //TODO Add Navigation here acc to Tracking Steps for 12 completed steps
              ToastInformation(
                'Your Pre sanction Letter is already generated!',
              );
              navigation.replace('Home');
              break;
            default:
              navigation.replace('Home');
          }
        } else {
          navigation.replace('CheckEligibilityEmailVerification');
        }
      }, 1500);

      return () => clearTimeout(timeout); // Clear timeout on component unmount
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  return (
    <View style={styles.mainContainer}>
      <LogoHeader
        title={t('checkEligibility.otpScreen.consentConfirmation')}
        navigation={navigation}
        canGoBack={true}
      />
      <ScrollView>
        <View style={styles.cardContainer}>
          <View style={styles.concentCardContainer}>
            <Text style={styles.titleText}>
              {t('checkEligibility.otpScreen.consentMessage')}
            </Text>
            <View style={styles.trafficLightContainer}>
              <Image resizeMode="contain" source={Images.trafficLight} />
              <Image
                resizeMode="contain"
                style={styles.trafficLight}
                source={Images.trafficLightAnimation}
              />
            </View>
            <Image resizeMode="contain" source={Images.road} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ConsentCapturedScreen;

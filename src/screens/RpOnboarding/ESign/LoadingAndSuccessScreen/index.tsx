import {View, Text, SafeAreaView, Image} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {Images} from '@assets/Images';
import ProgressCircle from 'react-native-progress/Circle';
import If from '@components/If';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  clearAbhflUser,
  clearGetUserInfoData,
  // createAbhflUser,
  fetchGetUserInfoFinal,
} from './Redux/sliceLoadingScreen';
import {clearLoginMmkvData} from '@utils/storageUtil';
import {setIsLoggedIn} from '@screens/HomeScreen/reduxEx/slice';
import {capitalizeFirstLetter} from '@utils/StringUtils';
// import Config from 'react-native-config';

export const cropType = 'sqr';

const LoadingAndSuccessScreen = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch();

  const {dataGetGetUserInfoFinal} = useSelector(
    (state: rootState) => state.reducerLoadingScreen,
  );

  useEffect(() => {
    dispatch(fetchGetUserInfoFinal());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect(() => {
  //   if (dataGetGetUserInfoFinal?.statusCode === 200) {
  //     const createUserPayload = {
  //       email: `${dataGetGetUserInfoFinal?.data?.mobile}@abhfl.com` ?? '',
  //       first_name: `${dataGetGetUserInfoFinal?.data?.firstname}` ?? '',
  //       last_name: `${dataGetGetUserInfoFinal?.data?.lastname}` ?? '',
  //       //TODO currently it is constant as there is one type rp being created
  //       role: Config.REFERRAL_PARTNER_ROLE_ID ?? '',
  //     };
  //     dispatch(createAbhflUser(createUserPayload));
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [dataGetGetUserInfoFinal]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress < 100) {
          return prevProgress + 1;
        }
        return prevProgress;
      });
    }, 60); // Adjust the interval to make it 6 seconds (6000 milliseconds)

    return () => clearInterval(interval);
  }, []);

  const getText = () => {
    if (progress > 0 && progress < 40) {
      return t('eSign.loadingSuccess.loadingText1');
    } else if (progress > 40 && progress < 80) {
      return t('eSign.loadingSuccess.loadingText2');
    } else {
      return t('eSign.loadingSuccess.loadingText3');
    }
  };

  useEffect(() => {
    return () => {
      dispatch(clearGetUserInfoData());
      dispatch(clearAbhflUser());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      {progress !== 100 ? (
        <View style={styles.loaderContainer}>
          <ProgressCircle
            progress={progress / 100}
            size={150}
            thickness={10}
            showsText
            formatText={() => `${progress}%`}
            textStyle={styles.loaderText}
            color={colors.primary.buttonGreenNew} // Change the color as needed
            unfilledColor={'#ECECEC'} // Change the unfilled color as needed
            borderWidth={0} // You can adjust the border width
          />
          <Text style={styles.statusText}>{getText()}</Text>
        </View>
      ) : (
        <View style={styles.headerContainer}>
          <Image
            resizeMode="contain"
            style={styles.imageStyle}
            source={Images.greenCheckMarkNew}
          />
          <Text style={styles.text1}>{`${t('eSign.loadingSuccess.prefix')} ${
            capitalizeFirstLetter(dataGetGetUserInfoFinal?.data?.firstname) ??
            ''
          }`}</Text>
          <Text style={styles.text2}>{`${t(
            'eSign.loadingSuccess.subHeading',
          )}`}</Text>
          <Text style={styles.labelText}>{`${t(
            'eSign.loadingSuccess.name',
          )}`}</Text>
          <View style={styles.borderTextContainer}>
            <Text style={styles.borderText}>{`${
              dataGetGetUserInfoFinal?.data?.firstname ?? ''
            } ${dataGetGetUserInfoFinal?.data?.lastname ?? ''} `}</Text>
          </View>
          <Text style={styles.labelText}>{`${t(
            'eSign.loadingSuccess.location',
          )}`}</Text>
          <View style={styles.borderTextContainer}>
            <Text style={styles.borderText}>{`${
              dataGetGetUserInfoFinal?.data?.business_location ?? ''
            }`}</Text>
          </View>
          <Text style={styles.labelText}>{`${t(
            'eSign.loadingSuccess.rpCode',
          )}`}</Text>
          <View style={styles.borderTextContainer}>
            <Text style={styles.borderText}>{`${
              dataGetGetUserInfoFinal?.data?.dsa_code ?? ''
            }`}</Text>
          </View>
        </View>
      )}
      <View style={styles.footerContainer}>
        <If condition={progress === 100}>
          <View style={styles.btnContainer}>
            <CustomButton
              title={t('eSign.loadingSuccess.cta')}
              buttonWidth={screen.w * 0.88}
              buttonHeight={60}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={() => {
                clearLoginMmkvData();
                dispatch(setIsLoggedIn(false));

                navigation.navigate('ScreenSignIn');
              }}
            />
          </View>
        </If>
      </View>
    </SafeAreaView>
  );
};

export default LoadingAndSuccessScreen;

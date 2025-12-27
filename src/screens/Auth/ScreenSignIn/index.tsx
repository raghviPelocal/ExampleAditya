import { ActivityIndicator, Image, Linking, Text, View, TouchableOpacity, Platform } from 'react-native';
import React, { useEffect, useMemo } from 'react';
import getStyles from './style';
import { useTheme } from '@hooks/global/useTheme';
import { Images } from '@assets/Images';
import { screen } from '@utils/deviceUtils';

import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useDispatch, useSelector } from 'react-redux';
import {
  MMKVTypeData,
  StorageKeys,
  clearLoginMmkvData,
  getStorageItems,
  saveStorageItems,
} from '@utils/storageUtil';
import {
  clearLoginData,
  fetchGetDashboardData,
  fetchToken,
} from './Redux/sliceLogin';
import { rootState } from '@services/redux/rootState';
import { ToastError } from '@utils/ToastUtil';
import { setIsLoggedIn } from '@screens/HomeScreen/reduxEx/slice';
import Config from 'react-native-config';
import CustomEmptyModal from '@components/CustomEmptyModal';
import { spacing } from '@design-system';
import CookieManager from '@react-native-cookies/cookies';
import { infoLog } from '@utils/LogUtils';
//import {JwtPayload, jwtDecode} from 'jwt-decode';
//import {decode} from 'base-64';
//import Config from 'react-native-config';

function ScreenSignIn({ navigation }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {
    isLoadingLogin,
    loginError,
    loginResponse,
    getDashboardDataResponse,
    isLoadingToken,
    isLoadingGetDashboardData,
  } = useSelector((state: rootState) => state.reducerLogin);

  useEffect(() => {
    if (loginError) {
      ToastError(loginError);
    }
  }, [loginError]);

  useEffect(() => {
    // clearLoginMmkvData();
    return () => {
      dispatch(clearLoginData());
    };
  }, []);

  useEffect(() => {
    if (loginResponse) {
      const code = getStorageItems({
        key: StorageKeys.LOGIN_CODE,
        typeData: MMKVTypeData.GET_STRING,
      });
      saveStorageItems({
        key: StorageKeys.ABHFL_TOKEN,
        value: loginResponse.data?.idToken,
      });

      // Debugging: Log stored token to verify
      const storedToken = getStorageItems({
        key: StorageKeys.ABHFL_TOKEN,
        typeData: MMKVTypeData.GET_STRING
      });
      if (!storedToken) {
        console.log("Token not saved properly!");
      }
      //TODO CHECK THIS LOGIC ___ LOGIN SCENARIO FOR EMPLOYEE
      const loginType = getStorageItems({
        key: StorageKeys.LOGIN_TYPE,
        typeData: MMKVTypeData.GET_STRING,
      });
      if (loginType === 'emp') {
        saveStorageItems({
          key: StorageKeys.AUTH_TOKEN,
          value: '',
        });
        dispatch(setIsLoggedIn(true));
        return;
      }
      dispatch(
        fetchGetDashboardData({
          session_id: code,
          token: loginResponse.data?.idToken ?? '',
        }),
      );
    }
  }, [loginResponse]);

  useEffect(() => {
    if (getDashboardDataResponse) {
      saveStorageItems({
        key: StorageKeys.USER_ID,
        value: getDashboardDataResponse?.data?.userData?.id ?? '',
      });
      saveStorageItems({
        key: StorageKeys.AUTH_TOKEN,
        value: getDashboardDataResponse?.data?.userData?.token ?? '',
      });
      dispatch(setIsLoggedIn(true));
    }
  }, [getDashboardDataResponse]);

  useEffect(() => {
    // called when app is open state.
    const linking = Linking?.addEventListener('url', ({ url }) => {
      var regex = /[?&]([^=#]+)=([^&#]*)/g,
        params = {} as { code: string },
        match;
      while ((match = regex.exec(url))) {
        params[match[1]] = match[2];
      }
      const useWebKit = true;
      // CookieManager.clearAll(useWebKit).then(res => {
      //   infoLog('CookieManager.clearAll =>' + res);
      // });
      const code = params.code;
      navigation.goBack();
      saveStorageItems({
        key: StorageKeys.LOGIN_CODE,
        value: code ?? '',
      });
      dispatch(fetchToken());
    });
    return () => {
      linking?.remove();
    };
  }, []);

  const handleClickResetPassword = () => {
    navigation.navigate('WebViewScreen', {
      url: 'https://finpartner.adityabirlacapital.com/baariga/home',
      title: 'Forgot Password',
    });
  };

  const url = Config.LOGIN_EMPLOYEE_URL;

  if (url) {
    Linking.openURL(url).catch(err => console.error('Error opening URL:', err));
  } else {
    console.error('LOGIN_EMPLOYEE_URL is undefined');
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Image
          source={Images.abhflLogoHeader}
          resizeMode="contain"
          style={styles.headerImage}
        />
      </View>
      <View style={styles.mt50}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.empContainer}>
        <CustomButton
          onPress={() => {
            saveStorageItems({
              key: StorageKeys.LOGIN_TYPE,
              value: 'emp',
            });
            // Linking.openURL(Config.LOGIN_EMPLOYEE_URL).catch(err => console.error('Error opening URL:', err));
            navigation.navigate('WebViewScreen', {
              url: Config.LOGIN_EMPLOYEE_URL,
              title: 'Sign in as Employee',
            });
          }}
          title="Sign in as Employee"
          buttonHeight={screen.h * 0.06}
          buttonWidth={screen.w * 0.8}
          type={CUSTOM_BUTTON_TYPES.OUTLINED}
          gradientColor={[colors.primary.pinkRed, colors.primary.bluePurple]}
        />

        {/* <CustomButton
          onPress={() => {
            saveStorageItems({
              key: StorageKeys.LOGIN_TYPE,
              value: 'emp',
            });

            const url = Config.LOGIN_EMPLOYEE_URL;

            if (url) {
              Linking.openURL(url)
                .catch(err => console.error('Error opening URL:', err));
            } else {
              console.error('LOGIN_EMPLOYEE_URL is undefined');
            }
          }}
          title="Sign in as Employee"
          buttonHeight={screen.h * 0.06}
          buttonWidth={screen.w * 0.8}
          type={CUSTOM_BUTTON_TYPES.OUTLINED}
          gradientColor={[colors.primary.pinkRed, colors.primary.bluePurple]}
        /> */}


      </View>
      <View style={styles.partnerContainer}>
        <CustomButton
          onPress={() => {
            //dispatch(setIsLoggedIn(true));
            saveStorageItems({
              key: StorageKeys.LOGIN_TYPE,
              value: 'prt',
            });
            setTimeout(() => {
              navigation.navigate('WebViewScreen', {
                url: Config.LOGIN_PARTNER_URL,
                title: 'Sign in as Partner',
              });
            }, 500);
          }}
          title="Sign in as Partner"
          buttonHeight={screen.h * 0.06}
          buttonWidth={screen.w * 0.8}
          type={CUSTOM_BUTTON_TYPES.OUTLINED}
          isLoading={isLoadingLogin}
          gradientColor={[colors.primary.pinkRed, colors.primary.bluePurple]}
        />
      </View>
      <TouchableOpacity
        onPress={handleClickResetPassword}
        style={styles.resetPasswordContainer}>
        <Text style={styles.resetPasswordText}>Forgot Password for Partners?</Text>
      </TouchableOpacity>
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.text1}>OR</Text>
        <View style={[styles.line, styles.mL20]} />
      </View>

      <View style={styles.partnerContainer}>
        {/* <CustomButton
          title="Register as Partner"
          buttonWidth={screen.w * 0.8}
          buttonHeight={screen.h * 0.06}
          type={CUSTOM_BUTTON_TYPES.DEFAULT}
          buttonColor={colors.primary.buttonGreenNew}
          handleButtonPress={() => {
            const iosUrl = 'https://apps.apple.com/in/app/stellar-aditya-birla-capital/id6736935961';
            const androidUrl = 'https://play.google.com/store/apps/details?id=com.abc.android';

            const selectedUrl = Platform.OS === 'ios' ? iosUrl : androidUrl;
            navigation.navigate('WebViewScreen', {
              url: selectedUrl,
              title: 'Register as Partner',
            });
          }} 
        /> */}
        <CustomButton
          title="Register as Partner"
          buttonWidth={screen.w * 0.8}
          buttonHeight={screen.h * 0.06}
          type={CUSTOM_BUTTON_TYPES.DEFAULT}
          buttonColor={colors.primary.buttonGreenNew}
          handleButtonPress={async () => {
            const iosUrl = 'https://apps.apple.com/in/app/stellar-aditya-birla-capital/id6736935961';
            const androidUrl = 'https://play.google.com/store/apps/details?id=com.abc.android';
            const url = Platform.OS === 'ios' ? iosUrl : androidUrl;

            try {
              const supported = await Linking.canOpenURL(url);
              if (supported) {
                await Linking.openURL(url); // opens in external browser
              } else {
                console.log("Can't handle URL:", url);
              }
            } catch (err) {
              console.log('Error opening link:', err);
            }
          }}
        />
      </View>
      <View style={styles.footerMainWrapper}>
        <Text style={styles.text2}>Features</Text>
        <View style={styles.footerContainer}>
          <View style={styles.gifContainer}>
            <Image
              source={Images.realTime}
              style={styles.gifImage}
              resizeMode="contain"
            />
            <Text style={styles.gifText}>{'Realtime\nReports'}</Text>
          </View>
          <View style={styles.gifContainer}>
            <Image
              source={Images.instantCode}
              style={styles.gifImage1}
              resizeMode="contain"
            />
            <Text style={[styles.gifText, styles.mt15]}>
              {'Instant Code\nGeneration'}
            </Text>
          </View>
          <View style={styles.gifContainer}>
            <Image
              source={Images.payout}
              style={styles.gifImage2}
              resizeMode="contain"
            />
            <Text style={[styles.gifText, styles.mt10]}>
              {'Payout\nDetails'}
            </Text>
          </View>
        </View>
      </View>
      <View />
      <CustomEmptyModal
        visible={isLoadingLogin || isLoadingToken || isLoadingGetDashboardData}>
        <View style={{ paddingVertical: spacing[3] }}>
          <ActivityIndicator size={'large'} />
          <Text style={styles.loadingText}>Please wait, logging in...</Text>
        </View>
      </CustomEmptyModal>
    </View>
  );
}

export default ScreenSignIn;

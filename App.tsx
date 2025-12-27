/* eslint-disable react-native/no-inline-styles */
import NetworkLoggerProvider from './src/components/NetworkLogger/NetworkLoggerProvider';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Alert, NativeModules, BackHandler, View } from 'react-native';

import Toast, { ErrorToast, SuccessToast } from 'react-native-toast-message';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
// redux-persist
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from '@services/redux/store';
// import store from '@services/redux/store';
import RouteManger from './src/navigation/RouteManger';
import { I18nProvider } from '@hooks/global/useLocale';
import { SheetProvider } from 'react-native-actions-sheet';
import '@services/ActionSheets/sheets';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { colors } from '@design-system';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { startNetworkLogging } from 'react-native-network-logger';
import { MMKVTypeData, StorageKeys, getStorageItems } from '@utils/storageUtil';
import { infoLog } from '@utils/LogUtils';
import JailMonkey from 'jail-monkey';
import RNExitApp from 'react-native-exit-app';
import Config from 'react-native-config';

const { RootDetection } = NativeModules;

const APP_CONFIG = Config.APP_CONFIG;

const toastConfig = {
  success: props => <SuccessToast {...props} text1NumberOfLines={3} />,
  error: props => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: 'red' }}
      text1NumberOfLines={3}
    />
  ),
};

function App(): React.JSX.Element {
  const navigationRef = useNavigationContainerRef();
  const [isAppReady, setAppReady] = useState(false);
  const token = getStorageItems({
    key: StorageKeys.AUTH_TOKEN,
    typeData: MMKVTypeData.GET_STRING,
  });
  if (token) {
    infoLog('Auth Token: ' + token);
  }
  const moveToNextScreen = () => {
    setTimeout(() => {
      setAppReady(true);
    }, 2850);
  };

  useEffect(() => {
    checkIfJailBroken();
  }, []);
  
  

  const checkIfJailBroken = async () => {
    const isProdOrStg = APP_CONFIG === 'prod' || APP_CONFIG === 'stg';

    const isJailMonkeyRooted = JailMonkey.isJailBroken();
    console.log('isJailMonkeyRooted:', isJailMonkeyRooted);
 
    let isNativeRooted = false;
    try {
      isNativeRooted = await RootDetection?.isDeviceRooted();
      console.log('isNativeRooted:', isNativeRooted);

    } catch (error) {
      console.warn('Native root check failed:', error);
    }

    const isRooted = isJailMonkeyRooted || isNativeRooted;

    if (isRooted) {
      if (isProdOrStg) {
        Alert.alert(
          'Security Alert',
          'Rooted or jailbroken device detected. The app will now close.',
          [{ text: 'OK', onPress: () => RNExitApp.exitApp() }],
          { cancelable: false }
        );
      } else {
        Toast.show({
          type: 'error',
          text1: 'Rooted device detected',
          text2: 'This is allowed only in dev/test environments',
        });
      }
      return;
    }

    // Safe to proceed
    startNetworkLogging();
    moveToNextScreen();
  };


  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <NavigationContainer ref={navigationRef}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <NetworkLoggerProvider>
              <I18nProvider>
                <Provider store={store}>
                  <PersistGate loading={null} persistor={persistor}>
                    <SheetProvider>
                      <StatusBar
                        barStyle={'dark-content'}
                        backgroundColor={colors.primary.white}
                      />
                      <RouteManger isAppReady={isAppReady} />
                      <Toast config={toastConfig} />
                    </SheetProvider>
                  </PersistGate>
                </Provider>
              </I18nProvider>
            </NetworkLoggerProvider>
          </GestureHandlerRootView>
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

export default App;

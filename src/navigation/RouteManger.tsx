import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MMKVTypeData, StorageKeys, getStorageItems} from '@utils/storageUtil';
import MainNavigator from './MainNavigator';
import AuthNavigator from './AuthNavigator';
import {useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import SplashScreen from '@screens/ScreenSplash';

type Props = {
  isAppReady: boolean;
  screenData?: {
    previousScreenName: string;
    currentScreenName: string;
  };
};

function RouteManger({isAppReady}: Props) {
  const Stack = createNativeStackNavigator();
  const {isSignedIn} = useSelector((state: rootState) => state.reducerEx);
  const token = getStorageItems({
    key: StorageKeys.AUTH_TOKEN,
    typeData: MMKVTypeData.GET_STRING,
  });

  /*   useEffect(() => {
    updateScreenNames(
      screenData.previousScreenName,
      screenData.currentScreenName,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screenData.previousScreenName, screenData.currentScreenName]);
 */
  return (
    <Stack.Navigator>
      {isAppReady ? ( //isAppReady
        <>
          {isSignedIn || token ? (
            <Stack.Screen
              name="Main"
              component={MainNavigator}
              options={{headerShown: false}}
            />
          ) : (
            <Stack.Screen
              name="Auth"
              component={AuthNavigator}
              options={{headerShown: false}}
            />
          )}
        </>
      ) : (
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{headerShown: false}}
        />
      )}
    </Stack.Navigator>
  );
}

export default RouteManger;

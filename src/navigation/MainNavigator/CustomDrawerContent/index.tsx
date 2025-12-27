import {View, Text, SafeAreaView, TouchableOpacity} from 'react-native';
import React, {useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {clearLoginMmkvData} from '@utils/storageUtil';
import {setIsLoggedIn} from '@screens/HomeScreen/reduxEx/slice';
import ProfileImage from '@components/ProfileImage';
import {
  DrawerActions,
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import {clearGetLeadCountData} from '@screens/HomeScreen/Redux/sliceGetLeadCount';

const CustomDrawerContent = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {colors} = useTheme();

  const styles = useMemo(() => getStyles(colors), [colors]);
  const dispatch = useDispatch();

  const {dataGetDashboard} = useSelector(
    (state: rootState) => state.reducerGetLeadCount,
  );

  // useEffect(() => {
  //   dispatch(fetchGetUserInfo({id: id}));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  const getName = useMemo(() => {
    let name = '';
    if (dataGetDashboard) {
      name = `${dataGetDashboard?.data?.user_data?.first_name ?? ''} ${
        dataGetDashboard?.data?.user_data?.last_name ?? ''
      } `;
    }
    return name;
  }, [dataGetDashboard]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        {/*   <TouchableOpacity
          style={styles.backIconBtn}
          onPress={() => navigation.dispatch(DrawerActions.closeDrawer())}>
          <Image
            source={Images.employmentTypeImg1}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity> */}
        <View style={styles.drawerHeader}>
          <ProfileImage name={getName} imageUri="" />
          <View style={styles.textContainer}>
            <Text style={styles.text1}>Welcome !</Text>
            <Text style={styles.text3}>{getName}</Text>
            <Text style={styles.text2}>
              {dataGetDashboard?.data?.user_data?.role ?? ''}
            </Text>
          </View>
        </View>
        <View style={styles.separator} />
      </View>
      <View style={styles.logoutButtonContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.dispatch(DrawerActions.closeDrawer());
            dispatch(clearGetLeadCountData());
            clearLoginMmkvData();
            setTimeout(() => {
              dispatch(setIsLoggedIn(false));
            }, 500);
            // setTimeout(() => {
            //   dispatch(resetAuthState()); // <-- Reset Redux state properly
            //   navigation.reset({
            //     index: 0,
            //     routes: [{ name: 'LoginScreen' }], // <-- Prevents navigation back to Dashboard
            //   });
            // }, 500);
          }}
          style={styles.logoutTextContainer}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      {/* TODO Confirm this Later */}
      {dataGetDashboard?.data?.user_data?.roleType === 'External' ? (
        <View style={styles.logoutButtonContainer}>
          <TouchableOpacity
            onPress={() => {
              navigation.dispatch(DrawerActions.closeDrawer());
              // ToastInformation('Coming Soon!');
              navigation.navigate('ScreenLeadListing');
            }}
            style={styles.logoutTextContainer}>
            <Text style={styles.logoutText}>Lead Listing</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default CustomDrawerContent;

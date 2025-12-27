import React from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// import DeviceInfo from 'react-native-device-info';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import Config from 'react-native-config';

const ButtonInterceptor = ({show}) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const buttonText = Config.APP_CONFIG;
  const containerStyle =
    Config.APP_CONFIG === 'dev'
      ? {backgroundColor: '#FF1744'}
      : {backgroundColor: '#00A36C'};

  if (!show) {
    return null;
  }
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => {
        // toggleInterceptor();
        navigation.navigate('ScreenNetworkLogger');
      }}
      style={styles.buttonStyle}>
      <View style={{...containerStyle, ...styles.containerStyle}}>
        <Text style={styles.versionTextStyle}>
          1.0.36
          {/* {`${DeviceInfo.getVersion()}` || '-'} */}
        </Text>
        <Text style={styles.textInputStyle}>{buttonText}</Text>
      </View>
    </TouchableOpacity>
  );
};

const btnDimensions = 44;
const styles = StyleSheet.create({
  buttonStyle: {
    position: 'absolute',
    right: 10,
    top: Dimensions.get('window').height / 2,
    zIndex: 99,
  },
  containerStyle: {
    width: btnDimensions,
    height: btnDimensions,
    borderRadius: btnDimensions / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInputStyle: {
    fontFamily: 'AnekLatin-SemiBold',
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
  versionTextStyle: {
    fontFamily: 'AnekLatin-Regular',
    color: 'white',
    fontSize: 10,
    textAlign: 'center',
  },
});

export default ButtonInterceptor;

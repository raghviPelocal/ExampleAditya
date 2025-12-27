import {spacing} from '@design-system';
import {heightPixel} from '@utils/deviceUtils';
import {Platform, StyleSheet} from 'react-native';

export default () =>
  StyleSheet.create({
    containerStyle: {
      height: heightPixel(90),
      justifyContent: 'center',
      flexDirection: 'row',
      marginHorizontal: spacing[0],
    },
    avatarListContainerStyle: {
      alignItems: 'center',
    },
    loaderContainer: {
      height: heightPixel(90),
      alignItems: 'center',
      justifyContent: 'center',
    },
    containerStyle2: {height: '100%'},

    mediaContainerStyle: {height: '100%'},
    textStyle: {color: 'white', fontSize: 14},
    nameTextStyle: {color: 'white'},
    storyAvtarContainerStyle: {
      backgroundColor: 'grey',
      marginHorizontal: Platform.OS === 'ios' ? 7 : 5.5,
      height: 55,
      alignItems: 'center',
      justifyContent: 'center',
      width: 55,
      borderRadius: 55,
      borderWidth: 2,
    },
    avtarImageStyle: {height: 50, width: 50, borderRadius: 50},
  });

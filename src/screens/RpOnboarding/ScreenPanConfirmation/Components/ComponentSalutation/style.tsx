import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: colors.primary.white,
      flexDirection: 'row',
    },
    text1: {
      color: colors.primary.black,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
    },
    text2: {
      color: colors.primary.black,
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Regular',
    },
    text3: {
      color: colors.primary.black,
      fontSize: fontPixel(11),
      fontFamily: 'AnekLatin-Regular',
    },
    text4: {
      color: colors.primary.buttonBlue,
      fontSize: fontPixel(11),
      fontFamily: 'AnekLatin-Regular',
    },
    text5: {
      color: colors.primary.black,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
    },
    signImage: {
      height: 50,
      width: 50,
      position: 'absolute',
      bottom: '18%',
    },
    signContainer: {
      position: 'absolute',
      bottom: '18%',
      right: '25%',
    },
    btnContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 20,
      height: 35,
      width: 'auto',
      borderRadius: 10,
      borderWidth: 1,
      paddingHorizontal: 28,
    },
    activeBtn: {
      backgroundColor: colors.primary.lighterBlue,
      borderColor: colors.primary.lightBlue,
    },
    inactiveBtn: {
      backgroundColor: colors.primary.lightgrey,
      borderColor: 'transparent',
    },
  });

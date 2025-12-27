import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, screen} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    amountValue: {
      fontSize: fontPixel(40),
      textAlign: 'center',
      marginTop: heightPixel(5),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.buttonBlue,
      paddingVertical: 0,
    },
    cardStyle: {
      height: screen.h * 0.52,
      width: screen.w,
      alignSelf: 'center',
      marginTop: spacing[1],
      marginBottom: spacing[2],
    },
    inputBorder: {
      justifyContent: 'center',
      alignSelf: 'center',
      marginVertical: spacing[1.5],
      paddingVertical: spacing[0],
      paddingHorizontal: spacing[1],
      borderWidth: 1,
      borderStyle: 'dashed',
      alignItems: 'center',
    },
    inputStyle: {
      fontFamily: 'AnekLatin-Bold',
      fontSize: fontPixel(14),
      textAlign: 'center',
      color: colors.primary.buttonPurple,
    },
    amountValue1: {
      fontSize: fontPixel(18),
      alignSelf: 'center',
      textAlign: 'center',
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.white,
      position: 'absolute',
      top: '46%',
    },
    errorStyle: {
      fontSize: fontPixel(12),
      alignSelf: 'center',
      textAlign: 'center',
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.dangerRed,
      marginBottom: heightPixel(5),
    },
    customTop: {
      top: '47.5%',
    },
  });

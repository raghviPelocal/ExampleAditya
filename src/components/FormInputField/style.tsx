import {StyleSheet} from 'react-native';
import {fontPixel, screen} from '@utils/deviceUtils';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    inputMainContainer: {
      marginTop: 20,
    },
    textInputStyle: {
      flex: 1,
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
    },
    inputContainer: {
      height: 48,
      borderWidth: 1,
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 15,
    },
    errorText: {
      marginStart: spacing[1],
      marginTop: spacing[0],
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.pinkRed,
    },
    inputHeader: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(15),
      marginBottom: 10,
    },
    inputImage: {
      height: 16,
      width: 16,
    },
    red: {
      color: colors.primary.pinkRed,
    },
    inputContainer1: {
      height: 48,
      borderWidth: 1,
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      paddingHorizontal: 15,
      //   width: screen.w * 0.65,
      flex: 1,
      marginStart: spacing[1],
    },
    container91: {
      height: 48,
      borderWidth: 1,
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      justifyContent: 'center',
      alignItems: 'center',
      width: screen.w * 0.15,
    },
    text91: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(15),
    },
    mobileContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    textInputContainer: {
      height: 48,
      borderWidth: 1,
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      paddingHorizontal: 15,
      flex: 1,
      justifyContent: 'center',
    },
    textInputStyle1: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
      color: colors.primary.black,
    },
  });

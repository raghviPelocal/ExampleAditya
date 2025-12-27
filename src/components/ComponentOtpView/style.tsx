import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {},
    parentPinView: {
      alignItems: 'center',
      flexDirection: 'row',
      paddingVertical: heightPixel(15),
      justifyContent: 'space-around',
    },
    container: {
      backgroundColor: colors.primary.white,
    },
    hiddenView: {
      width: 0,
      height: 0,
    },
    digitsStyle: {
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.darkBlue,
      fontSize: fontPixel(16),
    },
    activePinBorder: {
      borderRadius: 10,
      borderColor: colors.primary.lightBlue,
      borderWidth: 1,
    },
    subParentPinView: {
      width: heightPixel(50),
      height: heightPixel(50),
      backgroundColor: colors.primary.white,
      // marginLeft: 12,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: colors.primary.lightgrey,
      borderWidth: 1,
    },
    errorBorder: {
      borderColor: colors.primary.red,
    },
    errorText: {
      marginStart: spacing[1],
      fontSize: fontPixel(12),
      marginBottom: spacing[2],
      color: colors.primary.pinkRed,
      fontFamily: 'AnekLatin-Medium',
    },
  });

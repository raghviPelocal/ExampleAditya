import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.black,
      marginHorizontal: spacing[2],
      marginTop: heightPixel(20),
    },
    numberContainer: {
      marginHorizontal: spacing[2],
    },
    errorText: {
      color: colors.primary.red,
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
      marginTop: heightPixel(10),
      marginLeft: widthPixel(5),
    },
    footerContainer: {
      position: 'absolute',
      bottom: 20,
      marginHorizontal: spacing[2],
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
      marginTop: heightPixel(10),
    },
  });

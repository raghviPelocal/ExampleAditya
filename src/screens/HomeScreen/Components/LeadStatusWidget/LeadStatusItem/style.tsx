import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    container: {
      height: heightPixel(80),
      alignItems: 'center',
      marginTop: spacing[1],
      marginHorizontal: spacing[0],
      marginBottom: spacing[2],
    },
    container1: {
      marginRight: heightPixel(1),
      paddingHorizontal: spacing[0],
      backgroundColor: colors.primary.white,
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      borderBottomColor: colors.primary.white,
      borderTopLeftRadius: 6,
      borderTopRightRadius: 6,
      justifyContent: 'center',
      alignItems: 'center',
      width: widthPixel(80),
      height: heightPixel(40),
    },
    container3: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    container2: {
      paddingBottom: spacing[0],
      paddingHorizontal: spacing[2],
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      borderBottomStartRadius: 6,
      borderBottomEndRadius: 6,
      width: widthPixel(80),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.borderColorNew,
      borderTopColor: colors.primary.white,
      // flex:1
    },
    text1: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(7),
      color: colors.primary.black,
    },
    text2: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(17),
      color: colors.primary.black,
    },
    text3: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(7),
      color: colors.primary.white,
    },
    text4: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(16),
      color: colors.primary.white,
    },
    text5: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(10),
      marginTop: spacing[0],
      color: colors.primary.black,
    },
  });

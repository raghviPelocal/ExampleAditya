import {Platform, StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    actionContainer: {
      backgroundColor: colors.primary.white,
      paddingVertical: heightPixel(30),
    },
    btnContainer: {
      width: 'auto',
      marginTop: heightPixel(40),
      alignSelf: 'center',
      bottom: heightPixel(5),
    },
    title: {
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      marginHorizontal: spacing[2],
    },
    listDivider: {
      borderBottomWidth: 1,
      borderBottomColor: colors.primary.borderColorNew,
      marginTop: spacing[2],
    },
    inputWrapper: {
      marginHorizontal: spacing[4],
      justifyContent: 'center',
    },
    customInputWrapper: {
      height: 'auto',
      paddingTop: Platform.OS === 'ios' ? heightPixel(5) : 0,
      paddingBottom: Platform.OS === 'ios' ? heightPixel(10) : 0,
    },
  });

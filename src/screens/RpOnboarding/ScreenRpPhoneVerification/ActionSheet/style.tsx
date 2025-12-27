import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    actionContainer: {
      backgroundColor: colors.primary.white,
      paddingTop: 20,
      paddingHorizontal: spacing[3],
      paddingBottom: 30,
    },
    text1: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    text3: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
    },
    content: {
      flexDirection: 'row',
      marginTop: 20,
      alignItems: 'flex-start',
    },
    contentText: {
      width: screen.w * 0.8,
    },
    flex: {
      flex: 1,
    },
    checkBoxContainer: {
      width: screen.w * 0.1,
      marginTop: -12,
    },
    btnContainer: {
      width: 'auto',
      marginTop: heightPixel(40),
      alignSelf: 'center',
      bottom: heightPixel(5),
    },
  });

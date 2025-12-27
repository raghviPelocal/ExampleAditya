import {Platform, StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, screen} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    panCardContainer: {
      height: screen.w * 0.6,
      width: screen.w - spacing[6],
    },
    contentContainer: {
      paddingHorizontal: spacing[2],
      top: Platform.OS === 'ios' ? '29%' : '28%',
      bottom: 10,
      position: 'absolute',
      width: screen.w - spacing[6],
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
      fontFamily: 'AnekLatin-Regular-SemiBold',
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
      right: '34%',
    },
    marVertical5: {
      // marginVertical: 2,
    },
  });

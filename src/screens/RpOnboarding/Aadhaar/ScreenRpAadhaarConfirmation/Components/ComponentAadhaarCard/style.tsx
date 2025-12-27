import {StyleSheet} from 'react-native';
import {spacing} from '@design-system';
import {fontPixel, screen} from '@utils/deviceUtils';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
export default (colors: ColorItem) =>
  StyleSheet.create({
    aadhaarCardContainer: {
      height: screen.w * 0.6,
      width: screen.w - spacing[6],
    },
    text1: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    text2: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Medium',
    },
    text3: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Bold',
    },
    text4: {
      fontSize: fontPixel(18),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Bold',
    },
    contentContainer: {
      position: 'absolute',
      top: '30%',
      left: '35%',
    },
    contentContainer1: {
      position: 'absolute',
      top: '30%',
      right: '35%',
      left: 10,
      width: (screen.w - spacing[6]) * 0.68,
    },
    aadhaarNumberContainer: {
      position: 'absolute',
      bottom: '25%',
      left: '35%',
    },
  });

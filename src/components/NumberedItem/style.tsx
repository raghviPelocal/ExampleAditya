import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    containerStyle: {
      flexDirection: 'row',
      marginHorizontal: spacing[2],
      marginVertical: spacing[1],
    },
    textStyle: {
      marginStart: spacing[0],
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(13),
      lineHeight: fontPixel(22),
      color: colors.primary.black,
    },
    indexStyle: {
      marginEnd: spacing[0],
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(13),
      color: colors.primary.black,
      lineHeight: fontPixel(22),
    },
  });

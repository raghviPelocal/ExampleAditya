import {StyleSheet} from 'react-native';
import {ColorItem} from '../../hooks/global/useTheme/themeColors';
import {radius, spacing} from '../../design-system';
import {heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    topView: {
      paddingBottom: 100,
    },
    divider: {
      height: heightPixel(5),
      backgroundColor: colors.primary.dividerRed,
      borderRadius: radius[4],
      borderColor: colors.primary.dividerRed,
      borderWidth: heightPixel(1),
      marginHorizontal: spacing[2],
      marginBottom: spacing[3],
    },
  });

import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    textViewStyle: {
      marginHorizontal: spacing[2],
    },
  });

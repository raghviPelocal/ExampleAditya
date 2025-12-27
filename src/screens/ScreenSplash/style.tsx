import {StyleSheet} from 'react-native';

import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';

export default (colors: ColorItem) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.white,
    },
    image: {
      resizeMode: 'contain',
      marginHorizontal: spacing[2],
      width: 250, // Adjust the width and height based on your splash screen image size
      height: 100,
    },
  });

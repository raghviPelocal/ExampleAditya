import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      paddingVertical: spacing[1.5],
      flexDirection: 'row',
    },
    labelText: {
      color: colors.primary.black,
      marginStart: spacing[1],
      fontSize: fontPixel(12),
      flex: 1,
      fontFamily: 'AnekLatin-Regular',
      alignSelf: 'center',
    },
    withoutSpacingLabelText: {},
    container: {
      alignItems: 'center',
      paddingVertical: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    iconContainer: {
      display: 'flex',
      flexDirection: 'row',
    },
    icon: {height: 23, width: 23, top: 1},
  });

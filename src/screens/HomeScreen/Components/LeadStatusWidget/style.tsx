import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {radius, spacing} from '@design-system';
import {fontPixel, heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    text1: {
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      fontSize: fontPixel(16),
      marginBottom: spacing[1],
    },
    mainContainer: {
      alignItems: 'center',
      marginHorizontal: spacing[2],
      backgroundColor: '#FBFBFB',
      paddingTop: spacing[0],
      paddingBottom: spacing[1],
      paddingHorizontal: spacing[1],
      borderWidth: 1,
      borderRadius: radius[1],
      height: heightPixel(150),
      borderColor: colors.primary.borderColorNew,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 5,
    },
    rowStyleContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: heightPixel(100),
    },
    rowStyle: {
      flexDirection: 'row',
      marginHorizontal: spacing[2],
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

import {radius} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, screen} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    buttonContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: radius[0.5],
      height: screen.h * 0.068,
      backgroundColor: colors.primary.black,
    },
    buttonLabel: {
      fontSize: fontPixel(18),
      color: colors.primary.white,
      alignSelf: 'center',
      fontFamily: 'AnekLatin-Medium',
    },
    buttonLabelOutline: {
      fontSize: fontPixel(18),
      color: colors.primary.black,
      alignSelf: 'center',
      fontFamily: 'AnekLatin-Medium',
    },
    outlineContainer: {
      backgroundColor: colors.primary.white,
      flex: 1,
      width: '98.7%',
      margin: 1.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disableButton: {
      backgroundColor: colors.primary.fillGrey,
    },
  });

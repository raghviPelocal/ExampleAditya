import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {heightPixel, widthPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    trackStyle: {
      height: heightPixel(10),
      borderRadius: widthPixel(5),
    },
    sliderWrapper: {
      width: '85%',
      alignSelf: 'center',
      elevation: 5,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      position: 'absolute',
      bottom: spacing[6],
    },
    trackImage: {
      height: 40,
      width: 40,
    },
  });

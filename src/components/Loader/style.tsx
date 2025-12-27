import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    activityIndicatorWrapper: {
      alignItems: 'center',
      backgroundColor: colors.primary.white,
      borderRadius: 10,
      height: heightPixel(100),
      justifyContent: 'center',
      width: widthPixel(100),
    },
    modalBackground: {
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.4)',
      flex: 1,
      justifyContent: 'center',
    },
  });

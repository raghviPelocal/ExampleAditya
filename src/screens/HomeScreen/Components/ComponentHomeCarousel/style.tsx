import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {heightPixel} from '@utils/deviceUtils';
// import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      marginTop: spacing[4],
      overflow: 'hidden',
      backgroundColor: colors.primary.white,

      justifyContent: 'center',
      alignItems: 'center',
    },
    paginationContainer: {
      paddingVertical: 8,
    },
    paginationDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: 'rgba(0, 0, 0, 0.92)',
    },
    carouselItemContainer: {
      backgroundColor: '#C91F35',
      height: heightPixel(180),
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    carouselImage: {
      height: heightPixel(180),
      width: '100%',
    },
  });

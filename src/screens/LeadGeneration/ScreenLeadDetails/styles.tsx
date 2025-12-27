import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.headingNew,
      fontSize: fontPixel(15),
      fontFamily: 'AnekLatin-Medium',
    },
    rowStyle1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: heightPixel(5),
      flex: 1,
      overflow: 'hidden',
    },
    flex: {
      flex: 1,
    },
    flatListContainer: {
      paddingBottom: heightPixel(30),
      paddingHorizontal: spacing[2],
    },
    noDataContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
    noDataImage: {
      height: heightPixel(300),
      width: widthPixel(300),
    },
  });

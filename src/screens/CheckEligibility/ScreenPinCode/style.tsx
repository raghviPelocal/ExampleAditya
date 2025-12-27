import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    inputWrapper: {
      marginHorizontal: spacing[2],
    },
    listContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: spacing[1],
      flex: 1,
    },
    listSubContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      paddingVertical: spacing[1],
      maxWidth: '90%',
    },
    mapIconStyle: {
      height: heightPixel(40),
      width: widthPixel(50),
    },
    listTitle: {
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      marginBottom: heightPixel(4),
    },
    listSubTitle: {
      fontSize: fontPixel(11),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.darkGray,
    },
    listTextWrapper: {
      flex: 1,
      paddingLeft: spacing[1.5],
    },
    listSubWrapper: {
      alignItems: 'center',
      marginBottom: heightPixel(4),
    },
    listButton: {
      backgroundColor: colors.primary.buttonBlue,
      paddingHorizontal: spacing[2],
      paddingVertical: spacing[1],
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: widthPixel(8),
      marginBottom: heightPixel(6),
    },
    listButtonText: {
      color: colors.primary.white,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
    },
    listDistanceText: {
      color: colors.primary.black,
      fontSize: fontPixel(10),
      fontFamily: 'AnekLatin-Medium',
    },
    listDivider: {
      borderBottomWidth: 1,
      borderBottomColor: colors.primary.borderColorNew,
    },
    listMainWrapper: {
      marginHorizontal: spacing[2],
      marginVertical: spacing[1],
    },
  });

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
    headerWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
      alignItems: 'center',
    },
    editIcon: {
      height: heightPixel(25),
      width: widthPixel(25),
    },
    headerText: {
      fontSize: fontPixel(15),
      color: colors.primary.blackOpacity06,
      fontFamily: 'AnekLatin-Regular',
    },
    divider: {
      height: 1,
      backgroundColor: colors.primary.borderColorNew,
      marginHorizontal: spacing[2],
      marginTop: spacing[3],
    },
    mapIcon: {
      height: heightPixel(40),
      width: widthPixel(40),
      marginRight: widthPixel(10),
    },
    addressWrapper: {
      flexDirection: 'row',
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
      alignItems: 'center',
    },
    addressText: {
      fontSize: fontPixel(14),
      color: colors.primary.textDarkGrey,
      fontFamily: 'AnekLatin-Regular',
      maxWidth: '88%',
    },
    footer: {
      position: 'absolute',
      bottom: spacing[1],
    },
  });

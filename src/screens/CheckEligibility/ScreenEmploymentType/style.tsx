import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {radius, spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    headerWrapper: {
      margin: spacing[2],
    },
    title: {
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.black,
      fontSize: fontPixel(12),
      marginBottom: heightPixel(1),
    },
    subtitle: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(15),
      marginTop: spacing[1],
    },
    cardContainer: {
      borderRadius: radius[0.5],
      paddingVertical: 10,
      paddingHorizontal: 10,
      marginBottom: heightPixel(10),
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
      // paddingHorizontal: spacing[2]
    },
    cardWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardImage: {
      height: heightPixel(55),
      width: widthPixel(48),
    },
    wrapper1: {
      flexDirection: 'row',
      width: '60%',
    },
    cardTitle: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Medium',
      marginBottom: heightPixel(2),
    },
    cardSubtitle: {
      fontSize: fontPixel(9),
      color: colors.primary.textGrey,
      fontFamily: 'AnekLatin-Medium',
    },
    subWrapper: {
      justifyContent: 'center',
      marginHorizontal: spacing[1],
    },
    listButton: {
      backgroundColor: colors.primary.buttonGreenNew,
      paddingHorizontal: widthPixel(20),
      paddingVertical: heightPixel(8),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: radius[0.5],
    },
    listButtonText: {
      color: colors.primary.white,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
    },
    disableColor: {
      backgroundColor: colors.primary.fillGrey,
    },
  });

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

    concentCardContainer: {
      borderRadius: radius[1],
      margin: spacing[2],
      backgroundColor: colors.primary.borderColorNew,
      borderWidth: 1,
      zIndex: 1,
      shadowColor: colors.primary.borderGrey,
      borderColor: colors.primary.borderGrey,
    },
    titleText: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(18),
      alignSelf: 'center',
      marginTop: spacing[5],
      color: colors.primary.black,
    },
    subTitle: {
      fontFamily: 'AnekLatin-Medium',
      fontSize: fontPixel(16),
      color: colors.primary.black,
      marginHorizontal: spacing[2],
      marginTop: spacing[2],
    },
    subsubTitle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(13),
      color: colors.primary.black,
      marginHorizontal: spacing[2],
      marginVertical: heightPixel(8),
    },
    scrollStyle: {},
    numberContainer: {
      // marginHorizontal: spacing[1],
      marginRight: spacing[2],
      marginLeft: widthPixel(2),
    },
    indexStyle: {
      fontSize: fontPixel(10),
      fontFamily: 'AnekLatin-Regular',
      lineHeight: fontPixel(13),
    },
    titleStyle: {
      fontSize: fontPixel(10),
      fontFamily: 'AnekLatin-Regular',
      lineHeight: fontPixel(12),
      textAlign: 'justify',
    },
    subTitle2: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      marginHorizontal: spacing[2],
      marginTop: spacing[2],
      textAlign: 'justify',
    },
    subsub2Title: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(10),
      color: colors.primary.black,
      marginHorizontal: spacing[2],
      marginVertical: spacing[0],
      marginTop: spacing[2],
      marginBottom: spacing[7],
      textAlign: 'justify',
    },
    bottomBarContainer: {
      paddingHorizontal: spacing[2],
      height: 60,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    cardContainer: {
      flex: 1,
    },
  });

import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    partnerLogoWrapper: {
      marginVertical: '12%',
    },
    subContainer: {
      padding: spacing[0],
      marginLeft: spacing[3],
    },
    textStyle1: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(17),
      color: colors.primary.black,
      marginBottom: spacing[1.5],
    },
    textStyle2: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(17),
      color: colors.primary.black,
      marginBottom: spacing[2],
    },
    textStyle3: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      width: '92%',
    },
    textStyle4: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(14),
      color: colors.primary.black,
      marginTop: spacing[6],
    },
    cardView: {
      width: '92%',
      height: '36%',
      backgroundColor: colors.primary.white,
      borderRadius: 8,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 5,
      marginVertical: spacing[1.5],
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    cardSubView: {
      alignItems: 'center',
    },
    textStyle5: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(16),
      color: colors.primary.black,
    },
    textStyle6: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(10),
      color: colors.primary.black,
      marginTop: spacing[0],
    },
    rowContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.greyD8,
      borderRadius: 4,
      paddingVertical: 9,
      paddingHorizontal: spacing[1],
      marginHorizontal: widthPixel(5),
    },
    rowText: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(8),
      color: colors.primary.black,
    },
    cardFooter: {
      flexDirection: 'row',
      // width: '59%',
      justifyContent: 'space-between',
      bottom: spacing[1],
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
  });

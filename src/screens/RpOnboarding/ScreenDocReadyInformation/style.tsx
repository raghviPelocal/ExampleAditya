import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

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
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: spacing[0],
      marginHorizontal: spacing[7],
    },
    textLabel1: {
      fontSize: fontPixel(17),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    numWrapper: {
      marginBottom: spacing[1.5],
      marginTop: spacing[0],
    },
    textLabel2: {
      fontSize: fontPixel(110),
      color: colors.primary.buttonPurple,
      alignSelf: 'center',
      fontWeight: '700',
      // fontFamily: 'Inter-SemiBold',
    },
    textLabel3: {
      fontSize: fontPixel(17),
      color: colors.primary.black,
      textAlign: 'center',
      letterSpacing: 0.4,
      lineHeight: 22,
      fontFamily: 'AnekLatin-Bold',
    },
    textLabel4: {
      fontSize: fontPixel(16),
      color: colors.primary.black,
      lineHeight: 22,
      fontFamily: 'AnekLatin-Medium',
    },
    detailsWrapper: {
      width: screen.w * 0.8,
      marginTop: '8%',
      alignSelf: 'center',
      padding: spacing[1],
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: spacing[1],
    },
    rowImageStyle: {
      height: heightPixel(18),
      width: widthPixel(18),
    },
    emojiIconStyle: {
      height: heightPixel(21),
      width: widthPixel(21),
      right: 1,
      marginRight: -1,
    },
    rowText: {
      fontSize: fontPixel(14),
      color: colors.primary.black,
      marginLeft: widthPixel(14),
      fontFamily: 'AnekLatin-Regular',
    },
    detailSubWrapper: {
      marginTop: spacing[4],
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
    scrollContainer: {
      flex: 1,
      paddingBottom: screen.h * 0.07 + 40,
    },
    backContainer: {
      padding: spacing[1],
    },
    backImage: {
      height: heightPixel(32),
      width: widthPixel(32),
    },
    buttonMarginBottom:{
      marginBottom:10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      width: '100%',
    }
  });

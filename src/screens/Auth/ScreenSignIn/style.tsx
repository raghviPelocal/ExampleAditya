import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '../../../design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    headerContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: spacing[1],
      
    },
    headerImage: {
      // width: widthPixel(130),
      // height: heightPixel(100),
      width: widthPixel(300),
      height: heightPixel(180),
    },
    partnerLogoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    empContainer: {
      alignItems: 'center',
      marginTop: spacing[7],
    },
    partnerContainer: {
      alignItems: 'center',
      marginTop: heightPixel(18),
    },
    dividerContainer: {
      marginHorizontal: spacing[4],
      flexDirection: 'row',
      marginTop: heightPixel(30),
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: heightPixel(10),
    },
    line: {
      height: 2,
      backgroundColor: colors.primary.borderColorNew,
      width: '40%',
    },
    text1: {
      marginLeft: 20,
      fontSize: fontPixel(15),
      color: colors.primary.grey6,
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      color: colors.primary.black,
      fontSize: fontPixel(15),
      fontFamily: 'AnekLatin-Medium',
      textAlign: 'center',
      marginVertical: heightPixel(20),
    },
    mt15: {
      top: heightPixel(16),
    },
    mt10: {
      top: heightPixel(5),
    },
    mt50: {
      marginTop: heightPixel(18),
    },
    mL20: {
      marginLeft: widthPixel(20),
    },
    footerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      // backgroundColor: 'red',
      marginHorizontal: spacing[2],
    },
    gifContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    gifImage: {
      height: heightPixel(90),
      width: widthPixel(90),
    },
    gifImage1: {
      height: heightPixel(60),
      width: widthPixel(60),
    },
    gifImage2: {
      height: heightPixel(80),
      width: widthPixel(80),
    },
    gifText: {
      textAlign: 'center',
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
    },
    footerMainWrapper: {
      // position: 'absolute',
      // marginTop: 20,
      bottom: spacing[1],
      flex: 1,
      width: '100%',
    },
    loadingText: {
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.black,
      marginTop: spacing[3],
    },
    resetPasswordContainer: {
      marginTop: 8,
      alignItems: 'flex-end',
      marginRight:50

    },
    resetPasswordText: {
      color: colors.primary.bluePurple,
      // textDecorationLine: 'underline',
      fontSize: 14,
    },
  });

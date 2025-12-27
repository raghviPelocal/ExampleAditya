import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';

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
      paddingVertical: spacing[1],
      marginLeft: '8%',
      marginTop: spacing[0],
    },
    textLabel1: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(17),
      color: colors.primary.black,
      lineHeight: 22,
    },
    textLabel2: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(16),
      color: colors.primary.black,
      lineHeight: 22,
      marginTop: '5%',
    },
    otpViewWrapper: {
      justifyContent: 'center',
      marginHorizontal: '5%',
      marginVertical: spacing[1],
    },
    resendWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginLeft: spacing[1],
      marginRight: spacing[1],
    },
    resentOtpStyle: {
      fontFamily: 'AnekLatin-Medium',
      fontSize: fontPixel(14),
      color: colors.primary.buttonGreenNew,
    },
    timerStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(14),
      color: colors.primary.red,
      letterSpacing: 0.4,
      marginRight: 2,
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 25,
      width: '100%',
      flex: 1,
    },
    buttonMarginBottom:{
      marginBottom:10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      width: '100%',
    },
    buttonStyle: {
      marginTop: heightPixel(15),
    },
    buttonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
      color: colors.primary.dangerRed,
    },
    modalButtonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(17),
      color: colors.primary.white,
    },
    disableColor: {
      color: colors.primary.textDarkGrey,
    },
    imageStyle: {
      height: heightPixel(150),
      width: widthPixel(150),
    },
    modalText: {
      textAlign: 'center',
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(17),
      color: colors.primary.black,
    },
    closeButton: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '15%',
      marginBottom: '5%',
    },
    modalStyle: {
      paddingTop: spacing[1],
      paddingBottom: spacing[3],
      width: '100%',
      alignItems: 'center',
    },
    spacer: {
      marginTop: spacing[3],
    },
    buttonContainer: {width: '100%', marginTop: spacing[3]},
    cardStyle: {
      width: screen.w * 0.92,
      alignSelf: 'center',
      marginTop: spacing[5],
      marginBottom: spacing[2],
      paddingVertical: heightPixel(20),
      paddingHorizontal: widthPixel(15),
      borderRadius: 5,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 5,
      elevation: 5,
    },
    cardSubWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    captchaImgStyle: {
      height: heightPixel(35),
      width: widthPixel(120),
      marginLeft: spacing[1],
    },
    loaderStyle: {
      height: heightPixel(25),
      width: widthPixel(25),
      marginRight: spacing[0],
    },
    indicator: {alignSelf: 'center', marginRight: spacing[0]},
  });

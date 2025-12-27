import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    partnerLogoWrapper: {
      marginVertical: '12%',
    },
    loaderStyle: {
      marginTop: heightPixel(300),
    },
    subContainer: {
      justifyContent: 'center',
      paddingVertical: spacing[1],
      marginLeft: '8%',
      marginTop: spacing[0],
      marginRight: '4%',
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
      fontFamily: 'AnekLatin-Regular',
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
      bottom: 20,
      width: '100%',
      flex: 1,
    },
    buttonStyle: {
      marginTop: heightPixel(15),
    },
    buttonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
      color: colors.primary.dangerRed,
    },
    customColorBlue: {
      color: colors.primary.lightBlue,
    },
    disableColor: {
      color: colors.primary.textDarkGrey,
    },
    btnContainer2: {
      flex: 1,
      width: '100%',
      marginTop: 10,
    },
  });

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
    textViewStyle: {
      marginHorizontal: spacing[2],
    },
    subTitle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(17),
      color: colors.primary.black,
      marginTop: spacing[3],
      marginHorizontal: '7%',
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
      fontSize: fontPixel(13),
      color: colors.primary.buttonGreenNew,
    },
    timerStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(13),
      color: colors.primary.red,
      letterSpacing: 0.4,
      marginRight: 2,
    },
    disableColor: {
      color: colors.primary.textDarkGrey,
    },
    buttonStyle: {
      marginBottom: heightPixel(10),
      alignSelf: 'center',
    },
    buttonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(16),
      color: colors.primary.dangerRed,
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
    modalButtonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(17),
      color: colors.primary.white,
    },
  });

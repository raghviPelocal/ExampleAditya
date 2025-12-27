import {StyleSheet} from 'react-native';
import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.textGreen,
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: spacing[2],
    },

    partnerLogoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '12%',
    },
    headerContainer: {
      marginHorizontal: spacing[3],
      marginTop: '10%',
    },
    numberContainer: {
      backgroundColor: 'red',
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
    },
    footerContainer: {
      position: 'absolute',
      bottom: 90,
      // marginHorizontal: spacing[3],
      alignSelf: 'center',
    },
    flex: {
      flex: 1,
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
    },
    pdfIconStyle: {
      marginTop: '12%',
      alignSelf: 'center',
    },
    loaderStyle: {
      marginTop: heightPixel(300),
    },
    bottomText: {
      alignSelf: 'center',
      textAlign: 'center',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginVertical: spacing[4],
      lineHeight: 16,
    },
    pdfLogo: {
      height: heightPixel(120),
      width: widthPixel(200),
    },
    refreshText: {
      alignSelf: 'center',
      textAlign: 'center',
      fontSize: fontPixel(16),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    customButtonStyle: {
      marginTop: spacing[2],
      alignSelf: 'center',
    },
    refreshContainer: {
      marginTop: heightPixel(250),
      alignSelf: 'center',
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
  });

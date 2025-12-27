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
      alignSelf: 'center',
      color: colors.primary.black,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-Medium',
      marginTop: spacing[0],
    },

    text2: {
      alignSelf: 'center',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: spacing[2],
      textAlign: 'justify',
      lineHeight: heightPixel(16),
      marginHorizontal: spacing[1],
    },
    labelText: {
      fontSize: fontPixel(15),
      color: colors.primary.textGrey,
      fontFamily: 'AnekLatin-Regular',
      marginTop: spacing[3],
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
      bottom: 10,

      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
    },
    flex: {
      flex: 1,
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
      marginTop: 10,
    },
    pdfIconStyle: {
      marginTop: '20%',
      alignSelf: 'center',
    },
    bottomText: {
      alignSelf: 'center',
      textAlign: 'center',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginVertical: spacing[4],
      lineHeight: 20,
    },
    imageStyle: {
      alignSelf: 'center',
      height: heightPixel(80),
      width: widthPixel(80),
      marginTop: spacing[4],
    },
    borderTextContainer: {
      borderWidth: 1,
      marginTop: spacing[1],
      paddingHorizontal: spacing[2],
      paddingVertical: '3.5%',
      borderColor: colors.primary.borderColor,
      backgroundColor: colors.primary.fillGrey,
      borderRadius: 5,
    },
    borderText: {
      fontSize: 15,
      color: colors.primary.textDarkGrey,
      fontFamily: 'AnekLatin-Regular',
    },
    loaderContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: heightPixel(200),
    },
    loaderText: {
      fontSize: fontPixel(25),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.black,
    },
    statusText: {
      textAlign: 'center',
      color: colors.primary.black,
      marginTop: spacing[6],
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Regular',
    },
  });

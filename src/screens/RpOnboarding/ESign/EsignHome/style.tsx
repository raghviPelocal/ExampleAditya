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
      color: colors.primary.black,
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(10),
      color: colors.primary.black,
      marginTop: spacing[2],
      fontFamily: 'AnekLatin-Regular',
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
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
    },
    footerContainer: {
      position: 'absolute',
      bottom: 20,
      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    flex: {
      flex: 1,
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
    },
    text2Style: {
      color: colors.primary.textBlue,
      fontSize: fontPixel(17),
      alignItems: 'center',
      alignSelf: 'center',
      fontFamily: 'AnekLatin-Regular',
    },
    text3Style: {
      marginTop: spacing[2],
      marginBottom: spacing[4],
      color: colors.primary.black,
      fontSize: fontPixel(13),
      alignSelf: 'center',
      textAlign: 'center',
      fontFamily: 'AnekLatin-Regular',
    },
    imageStyle: {
      alignSelf: 'center',
      marginBottom: '10%',
      width: widthPixel(220),
      height: heightPixel(220),
    },
    scrollStyle: {
      maxHeight: '35%',
    },
    modalBtnContainer: {
      alignItems: 'center',
      width: '100%',
      marginBottom: '15%',
    },
    goBackBtnContainer:{
      marginTop:10,
      borderRadius:10,
      paddingVertical: 20,
      backgroundColor: colors.primary.buttonPurple,
      width:'100%'
    },
    goBackText:{
      color: colors.primary.white,
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    }
  });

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
    text1: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    text3: {
      fontSize: fontPixel(14),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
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
    footerContainer: {
      position: 'absolute',
      bottom: 20,
      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    loaderStyle: {
      marginTop: heightPixel(300),
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
      marginTop: 10,
    },
    container1: {
      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '35%',
    },
    successTextContainer: {
      marginHorizontal: spacing[2],
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '5%',
    },
    scoreContainer: {
      backgroundColor: colors.primary.lightgrey,
      width: screen.w - spacing[3] * 2,
      height: screen.h * 0.25,
      borderRadius: 8,
      alignItems: 'center',
    },
    scoreText: {
      fontSize: fontPixel(18),
      color: colors.primary.red,
      fontFamily: 'AnekLatin-SemiBold',
      marginTop: 20,
    },
    scoreText1: {
      fontSize: fontPixel(36),
      color: colors.primary.parrotGreen,
      fontFamily: 'AnekLatin-ExtraBold',
      marginTop: 20,
    },
    modalImage: {
      height: heightPixel(75),
      width: widthPixel(75),
      marginTop: spacing[2],
    },
    modalText: {
      fontSize: fontPixel(16),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
      marginTop: spacing[5],
      lineHeight: 22,
    },
    goBackBtnContainer:{
      marginBottom:10, 
      borderRadius:10,
      paddingVertical: 20,
      backgroundColor: colors.primary.buttonPurple,
    },
    goBackText:{
      color: colors.primary.white,
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    }
  });

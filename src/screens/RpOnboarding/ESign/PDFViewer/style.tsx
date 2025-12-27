import {StyleSheet} from 'react-native';
import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.textGreen,
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-Medium',
    },
    text2: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: spacing[1.5],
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
      bottom: 20,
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
    scrollStyle: {
      maxHeight: '45%',
    },
    pdf: {
      flex: 1,
      marginTop: spacing[2],
      marginHorizontal: spacing[2],
      backgroundColor: colors.primary.white,
      marginBottom: '20%',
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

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
    text1: {
      color: colors.primary.black,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-Medium',
    },
    text2: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
      marginTop: 10,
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
    },
    aadhaarContainer: {
      marginHorizontal: spacing[3],
      marginTop: 20,
      height: '55%',
    },
    panContainer: {
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
    },
    footerContainer: {
      position: 'absolute',
      bottom: 0,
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
      width: '100%',
      alignItems: 'center',
      marginTop:5
    },
    buttonStyle: {
      marginTop: heightPixel(15),
    },
    buttonTextStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(16),
      color: colors.primary.dangerRed,
    },
    btnContainer2: {
      flex: 1,
      width: '100%',
      marginTop: 0,
    },
    goBackBtnContainer:{
      marginBottom:5, 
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

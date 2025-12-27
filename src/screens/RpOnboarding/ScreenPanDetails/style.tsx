import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.black,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    text3: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-Medium',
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
    panContainer: {
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
    },
    footerContainer: {
      position: 'absolute',
      bottom: 10,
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
      marginTop: 10,
    },
    text4: {
      color: colors.primary.black,
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Medium',
    },
    text5: {
      color: colors.primary.lightBlue,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    checkBoxStyle: {
      alignItems: 'flex-start',
    },
    flexRow: {
      flexDirection: 'row',
    },
    checkBoxContainer: {
      width: screen.w * 0.1,
      // marginTop: -12,
    },
    contentText: {
      width: screen.w * 0.8,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: heightPixel(10),
    },
    goBackBtnContainer:{
      marginBottom:10, 
      marginRight:20,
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

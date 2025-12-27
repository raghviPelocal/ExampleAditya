import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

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
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: spacing[1],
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
    footerContainer: {
      position: 'absolute',
      bottom: 20,
      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      width:'100%'
    },
    flex: {
      flex: 1,
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
      marginTop: 0,
      marginBottom:10
    },
    text4: {
      color: colors.primary.black,
      fontSize: fontPixel(10),
      fontFamily: 'AnekLatin-Medium',
    },
    text5: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(10),
      fontFamily: 'AnekLatin-Medium',
    },
    checkBoxStyle: {
      alignItems: 'flex-start',
    },
    customMargin: {
      marginRight: '15%',
    },
    errorText: {
      color: colors.primary.red,
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
      marginTop: heightPixel(10),
      marginLeft: widthPixel(5),
    },
  });

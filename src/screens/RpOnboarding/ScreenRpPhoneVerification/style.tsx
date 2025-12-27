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
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    text3: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    partnerLogoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '12%',
    },
    headerContainer: {
      marginHorizontal: spacing[4],
      marginTop: '10%',
    },
    numberContainer: {
      marginHorizontal: spacing[4],
    },
    numberContainer1: {
      marginHorizontal: spacing[4],
    },
    footerContainer: {
      position: 'absolute',
      bottom: heightPixel(15),
      marginHorizontal: spacing[4],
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
      marginTop: 0,
      marginBottom:10
    },
    btnContainer2: {
      flex: 1,
      width: '120%',
      // marginTop: 15,
    },
    text4: {
      color: colors.primary.black,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
    },
    text5: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
    },
    errorText: {
      color: colors.primary.red,
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
      marginTop: heightPixel(10),
      marginLeft: widthPixel(5),
    },
  });

import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel} from '@utils/deviceUtils';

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
      fontSize: fontPixel(10),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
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
  });

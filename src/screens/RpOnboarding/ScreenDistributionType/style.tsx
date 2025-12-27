import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {fontPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    partnerLogoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '12%',
    },
    container1: {
      alignItems: 'center',
      marginTop: '6%',
    },
    disContainer: {
      paddingHorizontal: spacing[4],
      marginTop: '15%',
    },
    text1: {
      color: colors.primary.black,
      fontSize: fontPixel(15),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(10),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    parContainer: {
      paddingHorizontal: spacing[4],
      marginTop: '10%',
    },
    text3: {
      color: colors.primary.black,
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
      width: 'auto',
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
  });

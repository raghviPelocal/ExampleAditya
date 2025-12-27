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
      marginTop: 20,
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
      marginTop: '12%',
    },
    text3: {
      color: colors.primary.black,
      fontSize: fontPixel(17),
      width: 'auto',
      fontFamily: 'AnekLatin-SemiBold',
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
  });

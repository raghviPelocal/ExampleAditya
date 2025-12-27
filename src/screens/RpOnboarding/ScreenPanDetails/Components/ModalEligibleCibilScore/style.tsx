import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.blackOpacity06,
    },
    modalView: {
      width: '85%',
      backgroundColor: colors.primary.white,
      borderRadius: 16,
      padding: spacing[2],
      alignItems: 'center',
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    modalText: {
      marginTop: 20,
      textAlign: 'center',
      fontFamily: 'AnekLatin-Bold',
      fontSize: fontPixel(20),
      color: colors.primary.black,
    },
    scoreText: {
      textAlign: 'center',
      fontFamily: 'AnekLatin-Medium',
      fontSize: fontPixel(40),
      color: colors.primary.black,
    },
    minText: {
      marginTop: 5,
      textAlign: 'center',
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(12),
      color: colors.primary.black,
    },
    closeButton: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: spacing[3],
      marginBottom: spacing[1],
    },
    imageStyle: {
      height: heightPixel(100),
      width: widthPixel(170),
      marginTop: spacing[4],
    },
    headerContent: {
      alignItems: 'center',
      paddingHorizontal: spacing[3],
    },
  });

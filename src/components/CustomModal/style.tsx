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
      textAlign: 'center',
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(17),
      color: colors.primary.black,
    },
    closeButton: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '15%',
      marginBottom: '5%',
    },
    imageStyle: {
      height: heightPixel(150),
      width: widthPixel(150),
    },
    buttonTextStyle: {
      fontSize: fontPixel(17),
    },
  });

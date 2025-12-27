import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    inputMainContainer: {
      marginTop: spacing[3],
    },
    textInputStyle: {
      flex: 1,
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(14),
      color: colors.primary.black,
    },
    inputContainer: {
      height: heightPixel(52),
      borderWidth: 1,
      borderColor: colors.primary.borderColor,
      borderRadius: widthPixel(8),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: widthPixel(15),
    },
    errorText: {
      marginStart: spacing[1],
      marginTop: spacing[0],
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.red,
    },
    inputHeader: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(14),
      marginBottom: 10,
      left: 1,
    },
    inputImage: {
      height: 16,
      width: 16,
    },
    prefix: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(14),
      color: colors.primary.black,
    },
  });

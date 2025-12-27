import {Platform, StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    partnerLogoWrapper: {
      marginVertical: '12%',
    },
    subContainer: {
      justifyContent: 'center',
      paddingVertical: spacing[0],
      marginHorizontal: spacing[4],
    },
    titleStyle: {
      fontSize: fontPixel(16),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
      marginBottom: spacing[0],
    },
    subtitleStyle: {
      fontSize: fontPixel(14),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginVertical: spacing[1],
    },
    contentStyle: {
      fontSize: fontPixel(14),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
    },
    pickerWrapper: {},
    dropdownSeparator: {
      marginHorizontal: spacing[0],
      backgroundColor: colors.primary.lightgrey,
    },
    customBorderColor: {
      borderColor: colors.primary.borderColor,
    },
    dropDownTextStyle: {
      marginLeft: spacing[0],
      fontFamily:
        Platform?.OS === 'android' ? 'AnekLatin-Medium' : 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: Platform?.OS === 'android' ? fontPixel(12) : fontPixel(13),
    },
    dropDownCustomMargin: {
      marginVertical: Platform?.OS === 'android' ? 4 : spacing[0],
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
    dropDownSearchContainer: {
      borderBottomColor: colors.primary.borderColor,
    },
    searchTextStyle: {
      fontFamily:
        Platform?.OS === 'android' ? 'AnekLatin-Medium' : 'AnekLatin-Regular',
      color: colors.primary.black,
      paddingVertical: Platform?.OS === 'android' ? 0 : spacing[1],
      marginLeft: Platform?.OS === 'android' ? 0 : spacing[0],
    },
    nonEditableWrapper: {
      color: colors.primary.grey6,
    },
    errorText: {
      marginStart: spacing[1],
      fontSize: fontPixel(13),
      marginTop: heightPixel(5),
      color: colors.primary.pinkRed,
      fontFamily: 'AnekLatin-Medium',
    },
    buttonMarginBottom:{
      marginBottom:10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      width: '100%',
    }
  });

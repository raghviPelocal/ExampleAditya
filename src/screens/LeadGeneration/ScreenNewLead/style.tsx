import {Platform, StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.parrotGreen,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      marginTop: 10,
    },
    scrollView: {
      paddingBottom: '5%',
      paddingHorizontal: spacing[2],
    },
    btnContainer: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: '5%',
    },
    pickerWrapper1: {
      marginTop: spacing[2],
      zIndex: 400,
    },
    pickerWrapper2: {
      marginTop: spacing[2],
      zIndex: 300,
    },
    pickerWrapper3: {
      marginTop: spacing[2],
      zIndex: 200,
    },
    pickerWrapper4: {
      marginTop: spacing[2],
      zIndex: 100,
    },
    dropdownSeparator: {
      marginHorizontal: spacing[0],
      backgroundColor: colors.primary.lightgrey,
    },
    customBorderColor: {
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      // borderWidth: 1
    },
    dropDownContainer: {
      borderColor: colors.primary.borderColor,
      borderRadius: 4,
      borderWidth: 1,
      paddingVertical: heightPixel(6),
      paddingHorizontal: widthPixel(10),
      justifyContent: 'center',
    },
    dropDownTextStyle: {
      marginLeft: spacing[0],
      fontFamily:
        Platform?.OS === 'android' ? 'AnekLatin-Medium' : 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: Platform?.OS === 'android' ? fontPixel(12) : fontPixel(13),
    },
    dropDownItemContainer: {
      marginVertical: Platform?.OS === 'android' ? 4 : spacing[0],
      borderBottomWidth: 1,
      borderBottomColor: colors.primary.borderColorNew,
      marginHorizontal: widthPixel(10),
    },
    dropDownItemText: {
      color: colors.primary.black,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
      marginLeft: widthPixel(-15),
    },
    dropDownPlaceHolderText: {
      color: colors.primary.textDarkGrey,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Medium',
    },
    dropDownSelectedText: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(14),
    },
    inputHeader: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: fontPixel(15),
      marginBottom: 10,
    },
    radioLabel: {marginBottom: 0, fontFamily: 'AnekLatin-Medium'},
    errorText: {
      marginStart: spacing[1],
      marginTop: spacing[0],
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.pinkRed,
    },
    modalBtnContainer: {
      alignItems: 'center',
      width: '100%',
      marginBottom: '15%',
    },
    br4: {borderRadius: 4},
    mt20: {
      marginTop: heightPixel(20),
    },
    mt10: {
      marginTop: heightPixel(-10),
    },
    text6: {
      color: colors.primary.black,
      fontSize: fontPixel(15),
      fontFamily: 'AnekLatin-Regular',
    },
    checkBoxStyle: {
      alignItems: 'flex-start',
    },
    dropDownSearch: {
      color: colors.primary.black,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Medium',
      borderRadius: spacing[1],
    },
  });

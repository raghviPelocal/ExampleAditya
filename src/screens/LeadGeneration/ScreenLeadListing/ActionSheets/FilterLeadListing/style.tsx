import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    actionContainer: {
      backgroundColor: colors.primary.white,
      paddingBottom: heightPixel(30),
      height: screen.h - heightPixel(50),
    },
    btnContainer: {
      width: 'auto',
      marginTop: heightPixel(100),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: spacing[2],
    },
    title: {
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
    },
    headerTitle: {
      fontSize: fontPixel(17),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.white,
      //   marginHorizontal: spacing[2],
    },
    listDivider: {
      borderBottomWidth: 1,
      borderBottomColor: colors.primary.borderColorNew,
      marginTop: spacing[2],
    },
    inputWrapper: {
      marginHorizontal: spacing[4],
      justifyContent: 'center',
    },
    //
    headerRow: {
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: heightPixel(10),
      paddingHorizontal: spacing[3],
      backgroundColor: colors.primary.pinkRed,
      height: heightPixel(60),
      flexDirection: 'row',
    },
    filterRow: {
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: heightPixel(10),
      paddingHorizontal: spacing[3],
      backgroundColor: colors.primary.buttonPurpleLight,
      height: heightPixel(50),
      flexDirection: 'row',
      marginBottom: heightPixel(5),
    },
    image: {
      height: heightPixel(20),
      width: heightPixel(20),
    },
    containerView: {
      paddingHorizontal: spacing[3],
      marginBottom: heightPixel(20),
    },
    dateContainer: {
      borderRadius: 6,
      borderWidth: 1,
      paddingHorizontal: spacing[2],
      paddingVertical: spacing[1],
      borderColor: colors.primary.borderColor,
      marginTop: spacing[2],
      flexDirection: 'column',
    },
    flex1: {flex: 1},
    dateBox1: {
      flex: 1,
      alignItems: 'flex-start',
      color: 'red',
    },
    dateBox2: {
      flex: 1,
      color: 'blue',
      alignItems: 'flex-end',
    },
    textCheck: {
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
    },
    mt10: {
      marginTop: heightPixel(10),
    },
    dateTopContainer: {
      // flex: 1,
      marginHorizontal: spacing[3],
      justifyContent: 'space-between',
      // marginTop: spacing[1],
      marginBottom: spacing[4],
      flexDirection: 'row',
    },
    dateStyle2: {
      fontFamily: 'AnekLatin-Regular',
      alignSelf: 'flex-end',
      fontSize: fontPixel(18),
    },
    dateStyle: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(18),
    },
    checkBoxStyle: {
      alignItems: 'center',
      marginTop: 12,
      flexDirection: 'row',
    },
    textCheckbox: {
      marginStart: spacing[1],
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
    },
    imageCheckbox: {
      height: heightPixel(20),
      width: widthPixel(20),
    },
    searchWrapper: {
      borderColor: colors.primary.blackOpacity06,
      borderRadius: 6,
      marginTop: heightPixel(-10),
    },
  });

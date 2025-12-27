import {spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    mainContainer: {
      marginTop: 10,
    },
    backIconBtn: {
      height: 20,
      width: 20,
      marginHorizontal: 20,
    },
    backIcon: {
      height: 20,
      width: 20,
    },
    drawerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
      marginHorizontal: 20,
    },
    profileImage: {
      height: 74,
      width: 74,
      borderRadius: 74 / 2,
    },
    text1: {
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      fontSize: 16,
    },
    text2: {
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      fontSize: 13,
    },
    text3: {
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      fontSize: 13,
    },
    textContainer: {
      marginLeft: 10,
      flex: 1,
    },
    separator: {
      backgroundColor: colors.primary.borderGrey,
      height: 1,
      marginTop: 16,
    },
    logoutTextContainer: {
      height: 50,
      paddingHorizontal: spacing[2],
      marginBottom: spacing[0],
      flexDirection: 'row',
      alignItems: 'center',
    },
    logoutButtonContainer: {
      paddingTop: spacing[2],
    },
    logoutText: {
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      fontSize: 14,
      fontWeight: 'bold',
    },
    iconStyle: {
      width: 22,
      height: 22,
      marginRight: spacing[1],
    },
    biometricContainerStyle: {
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    biometricSubContainerStyle: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

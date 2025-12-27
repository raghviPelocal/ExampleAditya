import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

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
      fontSize: fontPixel(13),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-SemiBold',
      marginTop: 10,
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
    panContainer: {
      marginHorizontal: spacing[3],
      marginTop: spacing[3],
    },
    footerContainer: {
      position: 'absolute',
      bottom: 20,
      marginHorizontal: spacing[3],
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    flex: {
      flex: 1,
    },
    btnContainer: {
      flex: 1,
      width: 'auto',
    },
    text4: {
      color: colors.primary.black,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-Medium',
    },
    text5: {
      color: colors.primary.lightBlue,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
    },
    text6: {
      color: colors.primary.black,
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
    },
    checkBoxStyle: {
      alignItems: 'flex-start',
    },
    mt20: {
      marginTop: heightPixel(20),
    },
    inputHeader: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
      color: colors.primary.black,
      marginBottom: 10,
    },
    radioLabel: {marginBottom: 0, fontFamily: 'AnekLatin-Medium'},
    mt10: {
      alignItems: 'flex-start',
      marginTop: heightPixel(0),
    },
    kycNote: {
      color: colors.primary.armyGreen,
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(13),
      width: widthPixel(250),
      marginLeft: widthPixel(30),
    },
    radioContainer: {
      flexDirection: 'row',
      // justifyContent: 'center',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    btnContainer2: {
      flex: 1,
      width: '120%',
      marginTop: 10,
    },
  });

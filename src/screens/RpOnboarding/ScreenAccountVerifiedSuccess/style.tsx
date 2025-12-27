import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';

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
      marginTop: spacing[5],
      justifyContent: 'center',
      padding: spacing[0],
      marginLeft: spacing[5],
    },
    buttonWrapper: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      bottom: 20,
      width: '100%',
    },
    imageWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: spacing[1.5],
    },
    imageStyle: {
      height: heightPixel(70),
      width: widthPixel(70),
    },
    title: {
      color: colors.primary.black,
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-SemiBold',
      letterSpacing: 0.3,
    },
    inputWrapper: {
      marginLeft: spacing[5],
      marginVertical: spacing[1],
      marginRight: spacing[4],
      height: screen.h * 0.86,
    },
    inputHeader: {
      color: colors.primary.textGrey,
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Regular',
    },
    textInputContainer: {
      borderWidth: 1,
    },
    scrollContainer: {
      flex: 1,
    },
    textStyle2: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(17),
      color: colors.primary.black,
      marginBottom: spacing[2],
    },
    textStyle3: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      width: '92%',
      marginBottom: spacing[2],
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.blackOpacity06,
    },
    modalView: {
      width: '75%',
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
    indicator: {
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginTop: spacing[4],
      marginBottom: spacing[2],
      transform: [{scaleX: 1.6}, {scaleY: 1.6}],
    },
    textModal: {
      fontFamily: 'AnekLatin-Regular',
      fontSize: fontPixel(15),
      color: colors.primary.black,
      marginVertical: spacing[3],
    },
    buttonWrapperModal: {
      alignItems: 'center',
      alignSelf: 'center',
      width: '100%',
      marginBottom: spacing[2],
      marginTop: spacing[2],
    },
    buttonMarginBottom:{
      marginBottom:10,
      justifyContent: 'flex-end',
      alignItems: 'center',
      width: '100%',
    }
  });

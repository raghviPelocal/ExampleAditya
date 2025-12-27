import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    text1: {
      color: colors.primary.black,
      fontSize: fontPixel(18),
      fontFamily: 'AnekLatin-SemiBold',
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.black,
      marginTop: spacing[1.5],
      fontFamily: 'AnekLatin-REgular',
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
      marginTop: 10,
    },
    imageFrame: {
      alignSelf: 'center',
      marginTop: '18%',
      height: heightPixel(320),
      width: screen.w * 0.7,
    },
    faceImageContainer: {
      width: '70%',
      zIndex: 1,
      position: 'absolute',
      height: '56%',
      overflow: 'hidden',
      alignSelf: 'center',
      borderColor: colors.primary.white,
      borderRadius: 20,
      borderWidth: 1,
      marginTop: '28%',
    },
    faceImage: {
      width: '100%',
      height: '100%',
    },
    spacer: {
      height: 10,
    },
    goBackBtnContainer:{
      marginBottom:10, 
      borderRadius:10,
      paddingVertical: 20,
      backgroundColor: colors.primary.buttonPurple,
    },
    goBackText:{
      color: colors.primary.white,
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    }
  });

import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    cardStyle: {
      width: screen.w * 0.92,
      alignSelf: 'center',
      marginTop: spacing[1],
      marginBottom: spacing[2],
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      paddingVertical: heightPixel(20),
      paddingHorizontal: widthPixel(20),
      borderRadius: 10,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 10,
      elevation: 5,
      height: heightPixel(screen.h - heightPixel(300)),
      justifyContent: 'center',
      alignItems: 'center',
    },
    text1: {
      fontSize: fontPixel(20),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      marginTop: heightPixel(20),
      // textAlign: 'center',
    },
    text2: {
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.black,
    },
    text3: {
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      marginTop: heightPixel(5),
    },
    text4: {
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.white,
    },
    rowStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    rowStyle1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: heightPixel(20),
    },
    image1: {
      height: heightPixel(80),
      width: widthPixel(100),
    },
    imageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      padding: heightPixel(5),
      backgroundColor: colors.primary.buttonPurple,
      borderRadius: 8,
    },
    image2: {
      height: heightPixel(40),
      width: widthPixel(40),
    },
    imageContainer1: {
      justifyContent: 'center',
      alignItems: 'center',
      padding: heightPixel(5),
      backgroundColor: colors.primary.lightgrey,
      borderRadius: 8,
    },
    subContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    btnContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: heightPixel(8),
      paddingHorizontal: widthPixel(24),
      borderRadius: 14,
      backgroundColor: colors.primary.buttonGreenNew,
      width: widthPixel(90),
    },
    btnContainer1: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: heightPixel(8),
      paddingHorizontal: widthPixel(24),
      borderRadius: 14,
      backgroundColor: colors.primary.buttonGreenNew,
      width: widthPixel(100),
      position: 'absolute',
      top: heightPixel(90),
    },
    textContainer: {
      marginLeft: heightPixel(10),
      width: widthPixel(150),
    },
    image3: {
      height: heightPixel(240),
      width: widthPixel(100),
    },
    failedModalImage: {
      height: heightPixel(80),
      width: widthPixel(80),
      marginBottom: heightPixel(20),
    },
    image: {
      height: heightPixel(200),
      width: widthPixel(250),
      alignSelf: 'center',
    },
  });

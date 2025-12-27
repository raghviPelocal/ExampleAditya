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
    text1: {
      fontSize: fontPixel(24),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.black,
      width: widthPixel(180),
    },
    text2: {
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      marginTop: heightPixel(5),
    },
    text3: {
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Bold',
      color: colors.primary.black,
      marginTop: heightPixel(5),
    },
    text6: {
      fontSize: fontPixel(8),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      marginTop: heightPixel(5),
      textAlign: 'center',
    },

    cardStyle: {
      width: screen.w * 0.92,
      alignSelf: 'center',
      marginTop: spacing[1],
      marginBottom: spacing[2],
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      paddingVertical: heightPixel(20),
      paddingHorizontal: widthPixel(15),
      borderRadius: 10,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 10,
      elevation: 5,
    },
    credImage: {
      height: heightPixel(40),
      width: heightPixel(100),
    },
    cibilMeterImage: {
      height: heightPixel(300),
      width: heightPixel(300),
      marginTop: heightPixel(-50),
    },
    cloudImage: {
      height: heightPixel(30),
      width: heightPixel(100),
      marginLeft: widthPixel(-30),
    },
    rbiImage: {
      height: heightPixel(30),
      width: heightPixel(100),
      marginRight: widthPixel(-30),
    },
    creditContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: heightPixel(30),
    },
    bankingContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: heightPixel(20),
    },
    bankingContainer1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    container1: {
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    container2: {
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    text4: {
      fontSize: fontPixel(11),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      marginTop: heightPixel(5),
      textAlign: 'left',
      width: widthPixel(170),
    },
    text5: {
      fontSize: fontPixel(11),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
      marginTop: heightPixel(5),
      textAlign: 'right',
      width: widthPixel(150),
    },
    icons: {
      height: heightPixel(20),
      width: heightPixel(50),
    },
    safeContainer: {
      width: widthPixel(200),
      justifyContent: 'center',
      alignItems: 'center',
    },
    rowContainer: {
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexDirection: 'row',
      marginTop: heightPixel(10),
    },
    iconContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: widthPixel(100),
    },
    itrGif: {
      height: heightPixel(60),
      width: heightPixel(150),
      marginLeft: widthPixel(-40),
    },
    houseIcon: {
      height: heightPixel(20),
      width: heightPixel(20),
    },
    width50: {
      width: widthPixel(50),
    },
    creditScoreContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: heightPixel(250),
    },
    mb60: {
      marginBottom: heightPixel(60),
    },
    cibilText: {
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-Bold',
      color: colors.primary.black,
      // marginTop: heightPixel(-55),
    },
    cibilScoreText: {
      fontSize: fontPixel(24),
      fontFamily: 'AnekLatin-Bold',
      color: colors.primary.black,
      marginTop: heightPixel(-75),
    },
    loaderCard: {
      height: heightPixel(257),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary.white,
      opacity: 0.6,
      width: screen.w * 0.92,
      alignSelf: 'center',
      marginTop: spacing[1],
      marginBottom: spacing[2],
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      paddingVertical: heightPixel(20),
      paddingHorizontal: widthPixel(15),
      borderRadius: 10,
      position: 'absolute',
      top: heightPixel(-30),
    },
    loaderStyle: {
      position: 'absolute',
      top: heightPixel(100),
      left: widthPixel(150),
    },
    itrGifContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    centerLoader: {
      height: heightPixel(250),
      justifyContent: 'center',
    },
    mt100: {
      marginTop: heightPixel(100),
    },
  });

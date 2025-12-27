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
      marginTop: spacing[3],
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
    },
    text1: {
      fontSize: fontPixel(16),
      fontFamily: 'AnekLatin-SemiBold',
      color: colors.primary.sanctionRed,
      width: widthPixel(180),
    },
    text2: {
      fontSize: fontPixel(14),
      fontFamily: 'AnekLatin-Bold',
      color: colors.primary.black,
    },
    text3: {
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Bold',
      color: colors.primary.black,
    },
    text4: {
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Medium',
      color: colors.primary.white,
      marginTop: heightPixel(3),
    },
    f13: {
      fontSize: fontPixel(13),
    },
    text5: {
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.black,
    },
    text6: {
      fontSize: fontPixel(12),
      fontFamily: 'AnekLatin-Regular',
      color: colors.primary.white,
    },
    cardView: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    letterContainer: {
      borderWidth: 5,
      borderColor: '#D2A820',
      //   height: 200,
      width: screen.w - widthPixel(80),
    },
    row1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing[2],
    },
    image1: {
      height: heightPixel(80),
      width: widthPixel(120),
    },
    row2: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    row3: {
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
      paddingHorizontal: widthPixel(4),
      marginTop: heightPixel(10),
      flexWrap: 'wrap',
    },
    gradientContainer: {
      marginTop: heightPixel(20),
      marginHorizontal: spacing[2],
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.primary.sanctionRed,
      paddingHorizontal: spacing[2],
      paddingVertical: heightPixel(20),
    },
    row4: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    subContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    row5: {
      paddingHorizontal: spacing[2],
      marginTop: heightPixel(20),
    },
    mt5: {
      marginTop: heightPixel(5),
    },
    mt10: {
      marginTop: heightPixel(10),
    },
    row6: {
      paddingHorizontal: spacing[2],
      marginTop: heightPixel(30),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    btnContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      width: widthPixel(90),
      height: heightPixel(40),
      //   backgroundColor: colors.primary.fillGrey,
      borderRadius: 10,
      paddingHorizontal: widthPixel(5),
    },
    btnContainer1: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      width: widthPixel(90),
      height: heightPixel(40),
      backgroundColor: colors.primary.fillGrey,
      borderRadius: 10,
      paddingHorizontal: widthPixel(5),
    },
    image2: {
      height: heightPixel(20),
      width: heightPixel(20),
      marginRight: widthPixel(5),
    },
    row7: {
      marginTop: heightPixel(20),
      paddingHorizontal: spacing[2],
    },
    customTextStyle: {
      textAlign: 'center',
      fontSize: fontPixel(16),
      paddingHorizontal: spacing[2],
    },
    customTextStyle1: {
      textAlign: 'center',
      fontSize: fontPixel(14),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Bold',
    },
    image3: {
      height: heightPixel(40),
      width: heightPixel(40),
      position: 'absolute',
      top: heightPixel(-16),
      right: widthPixel(-15),
    },
    burstGif: {
      position: 'absolute',
      right: widthPixel(-30),
      width: widthPixel(400),
      top: widthPixel(-20),
    },
    mt20: {
      marginTop: heightPixel(0),
    },
    image4: {
      height: heightPixel(80),
      width: widthPixel(250),
    },
    image5: {
      position: 'absolute',
      height: heightPixel(40),
      width: widthPixel(60),
      top: 20,
      left: 100,
    },
    loader: {
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      flex: 1,
      bottom: spacing[2],
    },
    homeBtnContainer: {
      flex: 1,
      width: 'auto',
      marginVertical: 10,
      justifyContent: 'center',
      paddingHorizontal: spacing[2],
    },
  });

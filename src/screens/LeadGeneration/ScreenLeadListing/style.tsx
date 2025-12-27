import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';
import {spacing} from '@design-system';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    scrollView: {
      paddingBottom: '5%',
      paddingHorizontal: spacing[2],
    },
    cardContainer: {
      marginTop: heightPixel(20),
      borderRadius: 6,
      paddingHorizontal: widthPixel(10),
      paddingVertical: heightPixel(8),
      flex: 1,
      borderWidth: 1,
      borderColor: colors.primary.borderColorNew,
      shadowColor: colors.primary.black,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      // elevation: 5,
    },
    text1: {
      color: colors.primary.headingNew,
      fontSize: fontPixel(15),
      fontFamily: 'AnekLatin-Medium',
      width: widthPixel(250),
    },
    text2: {
      fontSize: fontPixel(12),
      color: colors.primary.headingNew,
      fontFamily: 'AnekLatin-Regular',
      width: 'auto',
    },
    text3: {
      fontSize: fontPixel(12),
      color: colors.primary.headingNew,
      fontFamily: 'AnekLatin-Regular',
      width: 'auto',
      textAlign: 'right',
    },
    text4: {
      fontSize: fontPixel(12),
      color: colors.primary.headingNew,
      fontFamily: 'AnekLatin-Regular',
      width: 'auto',
      textAlign: 'right',
      marginTop: heightPixel(2),
    },
    rowStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: heightPixel(5),
      flex: 1,
      overflow: 'hidden',
    },
    rowStyle1: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: heightPixel(5),
      flex: 1,
      overflow: 'hidden',
    },
    flex: {
      flex: 1,
    },
    white: {
      backgroundColor: colors.primary.white,
    },
    gray: {
      backgroundColor: colors.primary.buttonPurpleLight,
    },
    footerLoader: {alignItems: 'center', marginTop: heightPixel(30)},
    flatListContainer: {
      paddingBottom: heightPixel(30),
      paddingHorizontal: spacing[2],
    },
    noDataContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
    noDataImage: {
      height: heightPixel(300),
      width: widthPixel(300),
    },
    image: {
      height: heightPixel(25),
      width: widthPixel(25),
    },
    image1: {
      height: heightPixel(20),
      width: widthPixel(20),
      marginTop: heightPixel(3),
    },
    imageContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      // width: widthPixel(80),
    },
    statusContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      height: heightPixel(40),
      // width: widthPixel(40),
      marginLeft: widthPixel(10),
    },
    mt0: {
      marginTop: heightPixel(0),
    },
  });

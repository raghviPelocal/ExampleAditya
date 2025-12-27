import {radius, spacing} from '@design-system';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';
import {StyleSheet} from 'react-native';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {},
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingRight: spacing[3],
      paddingLeft: spacing[2],
      paddingVertical: spacing[1.5],
      backgroundColor: colors.primary.pinkRed,
    },
    logoContainer: {
      height: heightPixel(50),
      width: heightPixel(200),
      overflow: 'hidden',
      display: 'flex',
    },
    logo: {
      width: '100%',
      height: '100%',
    },
    profileContainer: {
      width: heightPixel(50),
      height: heightPixel(50),
      borderRadius: radius[4],
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileImage: {
      width: '100%',
      height: '100%',
      marginTop: heightPixel(8),
    },
    titleText: {
      fontFamily: 'AnekLatin-SemiBold',
      fontSize: fontPixel(20),
      color: colors.primary.black,
    },
    rightImage: {
      height: heightPixel(24),
      width: widthPixel(24),
    },
    bottomBorder: {
      height: 1,
      width: screen.w,
      backgroundColor: colors.primary.borderColorNew,
    },
    rightImageText: {
      fontFamily: 'AnekLatin-Medium',
      fontSize: fontPixel(15),
      color: colors.primary.black,
    },
    rightImageBtn: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: heightPixel(4),
      // width: screen.w * 0.2,
      // borderWidth: 1,
      // borderColor: colors.primary.borderColorNew,
      // borderRadius: 6,
    },
    titleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: spacing[2],
      paddingVertical: spacing[2],
      alignItems: 'center',
    },
    empty: {width: 20},
    backImage: {
      height: heightPixel(30),
      width: widthPixel(30),
    },
  });

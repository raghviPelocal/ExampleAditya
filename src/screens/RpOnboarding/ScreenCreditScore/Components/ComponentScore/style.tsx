import {StyleSheet} from 'react-native';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, screen, widthPixel} from '@utils/deviceUtils';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
export default (colors: ColorItem) =>
  StyleSheet.create({
    scoreContainer: {
      backgroundColor: colors.primary.cardGray,
      width: screen.w * 0.9,
      // height: screen.h * 0.25,
      borderRadius: 8,
      alignItems: 'center',
    },
    scoreText: {
      fontSize: fontPixel(18),
      color: colors.primary.red,
      fontFamily: 'AnekLatin-SemiBold',
      marginTop: '5%',
    },
    scoreText1: {
      fontSize: fontPixel(36),
      color: colors.primary.parrotGreen,
      fontFamily: 'AnekLatin-ExtraBold',
      marginTop: '7%',
      marginBottom: spacing[0],
    },
    image: {
      width: screen.w - spacing[3] * 4,
      // position: 'absolute',
      // bottom: 39,
      overflow: 'hidden',
    },
    line1: {
      height: heightPixel(18),
      width: 2,
      backgroundColor: colors.primary.darkGray,
    },
    line2: {
      height: heightPixel(12),
      width: 2,
      backgroundColor: colors.primary.lightGray,
      alignSelf: 'flex-end',
    },
    imageArrow: {
      width: widthPixel(28),
      position: 'absolute',
      top: heightPixel(8),
      // bottom: 20,
      // left: '5%',
    },
    imageContainer: {
      // position: 'absolute',
      // bottom: 0,
      width: screen.w - spacing[3] * 4,
    },
    scoreTextContainer: {
      flexDirection: 'row',
      width: screen.w - spacing[3] * 4,
      justifyContent: 'space-between',
      marginBottom: '10%',
      bottom: 2,
    },
    scoreText2: {
      fontSize: fontPixel(8),
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Regular',
      // marginTop: -30,
    },
  });

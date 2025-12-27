import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {radius, spacing} from '@design-system';
import {fontPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },

    concentCardContainer: {
      borderRadius: radius[2],
      marginHorizontal: spacing[2],
      marginTop: spacing[8],
      backgroundColor: colors.primary.cardGray,
      borderWidth: 1,
      zIndex: 1,
      shadowColor: colors.primary.borderGrey,
      borderColor: colors.primary.borderGrey,
    },
    titleText: {
      fontFamily: 'AnekLatin-Bold',
      fontSize: fontPixel(15),
      alignSelf: 'center',
      textAlign: 'center',
      marginTop: spacing[3],
      color: colors.primary.black,
    },
    cardContainer: {
      flex: 1,
    },
    trafficLight: {
      position: 'absolute',
      bottom: -20,
      left: -38,
    },
    trafficLightContainer: {
      flexDirection: 'row',
      alignSelf: 'center',
      marginTop: spacing[4],
      marginBottom: -spacing[8],
    },
  });

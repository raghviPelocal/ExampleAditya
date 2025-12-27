import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      marginTop: spacing[2],
      marginHorizontal: spacing[0],
      justifyContent: 'space-between',
      borderRadius: 12,
    },
    loaderStyle: {
      marginTop: heightPixel(50),
    },
    btnContainer: {
      alignItems: 'center',
      flex: 1,
      paddingVertical: spacing[1],
      paddingHorizontal: spacing[1],
    },
    text1: {
      fontFamily: 'AnekLatin-Regular',
      textAlign: 'center',
      fontSize: fontPixel(12),
      color: colors.primary.black,
      marginTop: spacing[1],
    },
    image: {
      height: heightPixel(75),
      width: widthPixel(75),
    },
    collectionStyle: {
      height: heightPixel(75),
      width: widthPixel(95),
    },
    divider: {
      width: widthPixel(10),
    },
    gridStyle: {
      // flex: 1,
      justifyContent: 'center',
      flexDirection: 'row',
      width: '33%',
      paddingVertical: spacing[1],
      // alignSelf: 'center',
      // alignItems: 'center',
    },
    imageContainer: {
      backgroundColor: colors.primary.cardGray,
      paddingHorizontal: spacing[2],
      paddingVertical: heightPixel(6),
      borderRadius: 10,
      borderColor: colors.primary.cardGrey,
      borderWidth: 1,
    },
    flatListContainer: {
      justifyContent: 'center',
      // alignItems: 'center',
      width: '100%',
    },
  });

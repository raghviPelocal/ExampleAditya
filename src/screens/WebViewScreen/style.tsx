import {StyleSheet} from 'react-native';
import {ColorItem} from '@hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel, widthPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.white,
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: widthPixel(10),
      marginTop: heightPixel(10),
    },
    backImage: {
      height: heightPixel(32),
      width: widthPixel(32),
    },
    titleStyle: {
      fontSize: fontPixel(18),
      marginStart: spacing[2],
      color: colors.primary.black,
      fontFamily: 'AnekLatin-Medium',
    },
    webViewStyle: {flex: 1},
    backContainer: {
      padding: spacing[1],
    },
    pdf: {
      flex: 1,
      marginBottom: '5%',
      marginTop: spacing[0],
      marginHorizontal: spacing[0],
    },
    loaderView: {
      flex: 1,
      // justifyContent: 'center',
      alignItems: 'center',
    },
    fullScreenLoader: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'white',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
    },
    loadingText: {
      marginTop: 10,
      fontSize: 14,
      color: 'gray',
    },
    
    
  });

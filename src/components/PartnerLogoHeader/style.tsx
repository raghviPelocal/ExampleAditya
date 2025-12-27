import {StyleSheet} from 'react-native';
import {heightPixel, screen} from '@utils/deviceUtils';

export default () =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    partnerImage: {
      width: screen.w,
      height: heightPixel(70),
    },
  });

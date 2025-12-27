import {StyleSheet, TextStyle} from 'react-native';

import sizes from './sizes';

const typographics: StyleSheet.NamedStyles<{
  title: TextStyle;
}> = {
  title: {
    fontFamily: 'AnekLatin-Medium',
    fontSize: sizes.widthPercentageToDP('6%'),
    lineHeight: sizes.widthPercentageToDP('8%'),
  },
};
export default typographics;

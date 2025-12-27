import {spacing} from '@design-system';
import {StyleSheet} from 'react-native';

export default () =>
  StyleSheet.create({
    bottomBarContainer: {
      paddingHorizontal: spacing[2],
      marginBottom: spacing[2],
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
  });

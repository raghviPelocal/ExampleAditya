import {StyleSheet} from 'react-native';

export default (colors: any) =>
  StyleSheet.create({
    buttonContainer: {
      backgroundColor: colors.primary.buttonPurple,
      paddingVertical: 20,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignSelf: 'center',
      width:'85%'
    },
    buttonText: {
      color: colors.primary.white,
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    },
  });

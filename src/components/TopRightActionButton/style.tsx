import { StyleSheet } from 'react-native';

export default (colors: any) =>
  StyleSheet.create({
    btn: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#CFCFCF',          // subtle border
      backgroundColor: '#F2F2F2',      // light gray like the figma
    },
    btnDisabled: {
      opacity: 0.6,
    },
    btnText: {
      color: '#4D4D4D',                // muted gray text from figma feel
      fontSize: 14,
      fontWeight: '500',
    },
  });

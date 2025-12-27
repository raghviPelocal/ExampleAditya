import { StyleSheet } from 'react-native';

const getStyles = (colors: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: '#fff',
      borderRadius: 12,
      overflow: 'hidden',
      elevation: 2,
      marginBottom: 16,
    },
    header: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: colors?.text?.heading || '#222',
    },

    row: {
      flexDirection: 'row',
      alignItems: 'stretch',
      borderBottomWidth: 1,
      borderBottomColor: '#f0f0f0',
    },
    leftCell: {
      width: 160,
      backgroundColor: '#b31e2d', // ABHFL red-ish
      paddingVertical: 12,
      paddingHorizontal: 12,
      justifyContent: 'center',
    },
    leftText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '700',
    },
    rightCell: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 12,
      justifyContent: 'center',
    },
    valueText: {
      color: colors?.text?.primary || '#333',
      fontSize: 13,
      fontWeight: '600',
    },
    linkText: {
      color: colors?.primary?.buttonPurple || '#0F2A71',
      fontSize: 13,
      fontWeight: '700',
      textDecorationLine: 'underline',
    },

    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 3,
      borderWidth: 1.2,
      borderColor: '#bbb',
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: colors?.primary?.buttonGreenNew || '#70B865',
      borderColor: colors?.primary?.buttonGreenNew || '#70B865',
    },
    checkmark: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '900',
      lineHeight: 12,
    },

    actionRow: {
      flexDirection: 'row',
      gap: 12,
    },
    actionBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: '#ddd',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
    },
    actionIcon: {
      fontSize: 16,
    },
  });

export default getStyles;

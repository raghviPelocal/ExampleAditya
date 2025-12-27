// features/CustomerList/style.tsx

import { StyleSheet } from 'react-native';

export default (colors: any = {}) =>
  StyleSheet.create({
    container: {
      backgroundColor: '#fff',
      flex: 1,
      padding: 16,
    },
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    iconLarge: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: '#ececec',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    mainTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#222',
    },
    subtitle: {
      fontSize: 15,
      color: '#888',
      marginLeft: 6,
    },
    card: {
      backgroundColor: '#f8f8f8',
      borderRadius: 8,
      marginBottom: 14,
      padding: 14,
      borderColor: '#e0e0e0',
      borderWidth: 1,
      elevation: 1,
    },
    customerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    avatarIcon: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: '#3398ed',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 8,
    },
    name: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#1565c0',
    //   textDecorationLine: 'underline',
    },
    label: {
      fontWeight: '500',
      color: '#444',
      minWidth: 105,
    },
    row: {
      flexDirection: 'row',
      marginBottom: 2,
      alignItems: 'flex-start',
    },
    value: {
      color: '#222',
      flexShrink: 1,
    },
    actionBtn: {
      marginTop: 7,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: '#3398ed',
      alignSelf: 'flex-start',
    },
    actionText: {
      color: '#3398ed',
      fontWeight: '600',
      fontSize: 14,
    },
  });

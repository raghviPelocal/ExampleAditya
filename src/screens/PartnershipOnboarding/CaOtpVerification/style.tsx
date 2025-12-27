import { StyleSheet } from 'react-native';

export default (colors: any) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: '#F5F6FA',
      alignItems: 'center',
    },

    // top-right action button
    headerRight: {
      width: '92%',
      alignSelf: 'center',
      alignItems: 'flex-end',
      marginTop: 12,
      marginBottom: 8,
    },

    card: {
      width: '92%',
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      paddingVertical: 18,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: '#E4E6EB',
    },

    cardTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#2C2C2C',
      textAlign: 'center',
      marginBottom: 12,
    },

    sectionHelper: {
      textAlign: 'center',
      color: '#6B7280',
      fontSize: 15,
      marginTop: 6,
      marginBottom: 8,
      lineHeight: 18,
    },

    otpHolder: {
      width: '100%',
      height: 90,
      // justifyContent: 'center',
      // alignItems: 'center',
      // backgroundColor:'red'
    },

    resendLink: {
      color: '#2F66F6',
      fontSize: 13,
      marginTop: 2,
      marginBottom: 12,
      alignSelf: 'flex-start',
      paddingLeft: 8,
    },

    divider: {
      height: 1,
      backgroundColor: '#EDEFF2',
      width: '100%',
      marginVertical: 10,
    },

    buttonsStack: {
      marginTop: 8,
      gap: 10,
    },

    cancelBtn: {
      marginTop: 4,
      opacity: 1,
    },
  });

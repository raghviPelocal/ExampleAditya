import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';


export default (colors: any) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: '#f6f6f6',
    },

    // top-right area for the RM button
    headerRight: {
      alignItems: 'flex-end',
      paddingHorizontal: 16,
      paddingTop: 16,
    },

    // scrolling
    scroll: {
      flex: 1,
    },
    contentContainer: {}, // (not used; keeping for parity if you prefer)
    scrollContent: {
      paddingBottom: 24,
    },

    card: {
      backgroundColor: '#fff',
      marginHorizontal: 16,
      marginTop: 8,
      marginBottom: 24,
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E6E6E6',
      shadowColor: '#000',
      shadowOpacity: 0.06,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },

    title: {
      fontWeight: '700',
      fontSize: 20,
      marginBottom: 12,
      color: '#333',
      alignSelf: 'center',
    },

    redStar: {
      color: 'red',
      marginRight: 2,
    },

    // wrap each input so we can place a tick on the right like the design
    inputRow: {
      position: 'relative',
      marginBottom: 8,
    },

    // readonly field visuals
    disabledInput: {
      backgroundColor: '#d8d8d8', // darker grey
      borderColor: '#d8d8d8',
    },
    disabledInputText: {
      color: '#6e6e6e',
    },

    // green tick (simple)
    verifiedDot: {
      position: 'absolute',
      right: 12,
      bottom: 14,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: '#4CAF50',
      alignItems: 'center',
      justifyContent: 'center',
    },
    verifiedTick: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '700',
      lineHeight: 16,
    },

    genderLabel: {
      color: '#666',
      marginTop: 20,
      //  marginBottom: 6,
    },

    pickerWrapper: {
      borderWidth: 1,
      borderColor: '#bdbdbd',
      borderRadius: 6,
      overflow: 'hidden',
      marginBottom: 14,
      backgroundColor: '#ECECEC',
    },
    picker: {
      height: 48,
      width: '100%',
    },

    buttonsStack: {
      marginTop: 8,
    },
    cancelBtn: {
      marginTop: 10,
    },

    bottomSpacer: {
      height: 12,
    },
    dropdownLabel: {
      fontSize: 14,
      fontWeight: '500',
      // color: colors.text.primary,
      color: '#111',
      marginBottom: 4,
    },

    dropdown: {
      borderWidth: 1,
      // borderColor: colors.border || '#ccc',
      borderColor: '#111',
      borderRadius: 6,
      paddingHorizontal: 12,
      paddingVertical: Platform.OS === 'ios' ? 12 : 0,
      fontSize: 14,
       color: '#111',
      // color: colors.text.primary,
      // backgroundColor: colors.background || '#fff',
      backgroundColor:'#fff',
      marginBottom: 16,
    },


  });
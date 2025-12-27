// style.tsx
import { StyleSheet } from 'react-native';
import { fontPixel, heightPixel, widthPixel } from '@utils/deviceUtils';

export default (colors: any) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors.primary.background,
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: heightPixel(24),
    },
    topRightRow: {
      width: '90%',
      alignSelf: 'center',
      alignItems: 'flex-end',
      marginTop: 10,
      marginBottom: 10,
    },
    cardContainer: {
      width: '92%',
      backgroundColor: '#FFFFFF',
      borderRadius: 10,
      padding: 16,
      borderWidth: 1,
      borderColor: '#E5E7EB',
      elevation: 2,
    },
    title: {
      marginBottom: heightPixel(14),
      fontSize: 20,
      fontWeight: '700',
      color: '#2C2C2C',
      textAlign: 'center',
    },
    input: {
      marginBottom: heightPixel(14),
    },
    disabledInput: {
      backgroundColor: '#d1d1d1', 
      borderColor: '#c0c0c0',     
    },
    disabledInputText: {
      color: '#1a1a1a',
    },
    errorText: {
      color: colors.primary.red,
      fontSize: fontPixel(13),
      fontFamily: 'AnekLatin-Regular',
      marginTop: heightPixel(6),
      marginLeft: widthPixel(4),
      marginBottom: heightPixel(6),
    },
    // tcRow: {
    //   flexDirection: 'row',
    //   alignItems: 'center',
    //   paddingVertical: heightPixel(6),
    //   marginBottom: heightPixel(16),
    // },
    tcCheck: {
      width: 18,
      height: 18,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: '#C7CBD1',
      marginRight: 8,
      backgroundColor: '#FFFFFF',
    },
    tcText: {
      fontSize: fontPixel(14),
      color: '#111827',
    },
    buttonsStack: {
      marginTop: 4,
      gap: 10,
    },
    cancelBtn: {
      // keeps spacing consistent with figma’s purple secondary
    },
    tcRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 15,
      marginBottom: 20
    },
    checkBox: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: '#999',
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkBoxChecked: {
      backgroundColor: '#4CAF50', // green
      borderColor: '#4CAF50',
    },
    checkMark: {
      color: '#fff',
      fontSize: 14,
    },
    tcLink: {
      marginLeft: 8,
      color: 'blue',
      // textDecorationLine: 'underline',
    },
    
  });

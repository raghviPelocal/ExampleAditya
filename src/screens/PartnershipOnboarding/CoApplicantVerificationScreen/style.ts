// style.ts
import { StyleSheet, Platform } from 'react-native';

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  android: {
    elevation: 4,
  },
  default: {},
});

const getStyles = (colors: any) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors?.background?.default || '#F6F7F9',
    },

    scrollContent: {
      padding: 16,
      paddingBottom: 32,
    },

    card: {
      backgroundColor: colors?.surface?.card || '#FFFFFF',
      borderRadius: 14,
      padding: 16,
      ...cardShadow,
    },

    cardTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors?.text?.primary || '#111827',
      marginBottom: 12,
      textAlign: 'center',
    },

    input: {
      marginTop: 10,
      marginBottom: 4,
      borderWidth: 1,
      borderColor: colors?.border?.default || '#E5E7EB',
      borderRadius: 10,
      backgroundColor: colors?.surface?.input || '#FFFFFF',
      // note: the CustomInputField likely provides its own padding;
      // these props keep layout consistent if it doesn't.
      paddingHorizontal: 12,
      paddingVertical: 10,
    },

    errorText: {
      color: colors?.semantic?.danger || '#DC2626',
      fontSize: 12,
      marginTop: 4,
      marginBottom: 6,
    },

    simpleLabel: {
      marginTop: 10,
      marginBottom: 6,
      color: colors?.text?.secondary || '#374151',
      fontSize: 14,
      fontWeight: '500',
    },

    pickerWrapper: {
      borderWidth: 1,
      borderColor: colors?.border?.default || '#E5E7EB',
      borderRadius: 10,
      backgroundColor: colors?.surface?.input || '#FFFFFF',
      overflow: 'hidden',
    },

    picker: {
      height: 44,
      width: '100%',
    },

    // Terms & Conditions row
    tcRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
      marginBottom: 8,
    },

    tcBox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 1.5,
      borderColor: colors?.border?.default || '#D1D5DB',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
      backgroundColor: '#FFFFFF',
    },

    tcBoxChecked: {
      backgroundColor: colors?.primary?.buttonGreenNew || '#22C55E',
      borderColor: colors?.primary?.buttonGreenNew || '#22C55E',
    },

    tcTick: {
      color: '#FFFFFF',
      fontWeight: '700',
      fontSize: 12,
      lineHeight: 12,
    },

    tcLink: {
      color: colors?.primary?.link || '#2563EB',
      fontSize: 14,
    },

    // Buttons
    buttonsStack: {
      marginTop: 16,
      gap: 12,
    },

    btnGap: {
      marginTop: 8,
    },

    cancelBtn: {
      marginTop: 8,
      opacity: 0.95,
    },

    // (optional) if you show a greyed, non-editable input anywhere
    disabledInput: {
      backgroundColor: '#F3F4F6',
    },
    disabledInputText: {
      color: '#6B7280',
    },
    inputBase: {
      marginTop: 10,
      marginBottom: 4,
      borderWidth: 1,
      borderColor: colors?.border?.default || '#E5E7EB',
      borderRadius: 10,
      backgroundColor: colors?.surface?.input || '#FFFFFF',
    },

    // no vertical padding in wrapper so inner TextInput isn't clipped
    inputNoClip: {
      paddingVertical: 0,
      paddingTop: Platform.OS === 'android' ? 2 : 0, // tiny headroom on Android
      paddingBottom: 0,
      paddingHorizontal: 12, // horizontal spacing is fine here
      minHeight: 48,         // give room for the inner input
      overflow: 'hidden',
    },
    inputRow: {
     position: 'relative',
     marginBottom: 8,
   },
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
  });

export default getStyles;

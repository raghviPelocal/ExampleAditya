import { StyleSheet } from 'react-native';

const getStyles = (colors: any) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: colors?.background ?? '#FFFFFF',
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 32,
    },
    screenTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors?.textPrimary ?? '#111111',
      marginBottom: 12,
      textAlign: 'center',
    },

    // Card
    card: {
      backgroundColor: colors?.cardBackground ?? '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
      borderWidth: 1,
      borderColor: colors?.border ?? '#E6E6E6',
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors?.textPrimary ?? '#111111',
    },
    chevron: {
      fontSize: 24,
      lineHeight: 24,
      color: colors?.textSecondary ?? '#777777',
    },

    input: {
      marginTop: 6,
      marginBottom: 12,
    },
    simpleLabel: {
      marginTop: 6,
      color: colors?.textSecondary ?? '#555555',
      marginBottom: 6,
      fontSize: 14,
    },

    // Vintage row
    vintageRow: {
      flexDirection: 'row',
      columnGap: 12,
    },
    vintageCol: {
      flex: 1,
    },

    // Pickers
    pickerWrapper: {
      borderWidth: 1,
      borderColor: colors?.border ?? '#E0E0E0',
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: colors?.inputBackground ?? '#FFFFFF',
      height: 48,
      justifyContent: 'center',
    },
    picker: {
      height: 48,
      width: '100%',
    },

    note: {
      marginTop: 4,
      marginBottom: 12,
      fontSize: 12,
      color: colors?.textMuted ?? '#777777',
    },

    buttonsStack: {
      marginTop: 8,
      rowGap: 10,
    },
    cancelBtn: {
      marginTop: 6,
    },

    addMoreBtn: {
      height: 48,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors?.border ?? '#CFCFCF',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 4,
      backgroundColor: colors?.surface ?? '#FFFFFF',
    },
    addMoreText: {
      color: colors?.textPrimary ?? '#111111',
      fontWeight: '600',
    },
    tapWrapper: {
    position: 'relative',
  },
  absoluteTap: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,          // ensure overlay sits above the input
  },
  redStar: {
     color: 'red',
   },
  });


export default getStyles;

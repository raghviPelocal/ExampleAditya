import { StyleSheet } from 'react-native';

export default (colors: any) =>
 StyleSheet.create({
   mainContainer: {
     flex: 1,
     backgroundColor: '#f6f6f6',
   },
   scrollContent: {
     paddingHorizontal: 16,
     paddingTop: 12,
     paddingBottom: 24,
   },
   card: {
     backgroundColor: '#fff',
     borderRadius: 12,
     borderWidth: 1,
     borderColor: '#e5e5e5',
     padding: 16,
     shadowColor: '#000',
     shadowOpacity: 0.06,
     shadowRadius: 6,
     shadowOffset: { width: 0, height: 2 },
     elevation: 2,
   },

   // Header
   congrats: {
     fontSize: 26,
     fontWeight: '700',
     color: '#c74246', // reddish like the design text
     alignSelf: 'center',
     marginBottom: 10,
   },

   // Gauge
   gaugeWrap: {
     marginTop: 6,
     marginBottom: 12,
     alignSelf: 'center',
     alignItems: 'center',
   },
   gaugeTrack: {
     flexDirection: 'row',
     overflow: 'hidden',
     borderRadius: 90,
     width: 220,
     height: 60,
     backgroundColor: '#eee',
   },
   gaugeSlice: {
     flex: 1,
     height: '100%',
   },
   gaugePoor: { backgroundColor: '#e57373' },
   gaugeFair: { backgroundColor: '#ffb74d' },
   gaugeGood: { backgroundColor: '#81c784' },
   gaugeExcellent: { backgroundColor: '#4caf50' },
   gaugeNeedle: {
     marginTop: -10,
     width: 0,
     height: 0,
     borderLeftWidth: 6,
     borderRightWidth: 6,
     borderBottomWidth: 20,
     borderLeftColor: 'transparent',
     borderRightColor: 'transparent',
     borderBottomColor: '#444',
     transform: [{ rotate: '15deg' }], // points between GOOD/EXCELLENT
   },

   decile: {
     fontSize: 18,
     fontWeight: '700',
     color: '#2d2d2d',
     textAlign: 'center',
     marginTop: 8,
   },
   subtitle: {
     textAlign: 'center',
     color: '#f29b2a',
     marginTop: 4,
     marginBottom: 8,
     fontWeight: '600',
   },

   // Offers
   offerList: {
     marginTop: 6,
   },
   offerRow: {
     borderWidth: 1,
     borderColor: '#d9d9d9',
     borderRadius: 10,
     padding: 12,
     marginBottom: 12,
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
     backgroundColor: '#fff',
   },
   offerLeft: {
     width: '48%',
   },
   offerAmount: {
     fontSize: 18,
     fontWeight: '700',
     color: '#ff8f00',
     marginBottom: 4,
   },
   offerLabel: {
     color: '#666',
     fontSize: 12,
   },

   // Not satisfied area
   notSatisfied: {
     textAlign: 'center',
     color: '#f29b2a',
     fontWeight: '700',
     marginTop: 10,
     marginBottom: 8,
   },
   ctaSpacing: {
     marginTop: 6,
   },

   orWrap: {
     alignItems: 'center',
     marginVertical: 6,
   },
   orText: {
     color: '#888',
     fontWeight: '700',
   },
   requiredText: {
     textAlign: 'center',
     color: '#888',
     marginBottom: 8,
   },
   requiredAmt: {
     color: '#d32f2f',
     fontWeight: '800',
   },

   bottomButton: {
     marginTop: 6,
   },
 });
import { StyleSheet } from 'react-native';

export default (colors: any) =>
 StyleSheet.create({
   mainContainer: {
     flex: 1,
     backgroundColor: '#F6F6F6',
   },
   scrollContent: {
     paddingHorizontal: 16,
     paddingTop: 12,
     paddingBottom: 8,
   },

   // Card
   card: {
     backgroundColor: '#FFF',
     borderRadius: 12,
     borderWidth: 1,
     borderColor: '#E5E5E5',
     padding: 16,
     shadowColor: '#000',
     shadowOpacity: 0.06,
     shadowRadius: 6,
     shadowOffset: { width: 0, height: 2 },
     elevation: 2,
     marginBottom: 16,
   },
   cardTitle: {
     alignSelf: 'center',
     fontSize: 20,
     fontWeight: '700',
     color: '#333',
     marginBottom: 10,
   },
   redStar: {
     color: 'red',
   },
   input: {
     marginBottom: 12,
   },

   // fake icon box for DOB (just visual)
   iconBox: {
     width: 18,
     height: 18,
     borderRadius: 4,
     backgroundColor: '#E0E0E0',
     marginRight: 6,
   },

   simpleLabel: {
     color: '#6B6B6B',
     marginBottom: 6,
     marginTop: 2,
   },

   pickerWrapper: {
     borderWidth: 1,
     borderColor: '#CFCFCF',
     borderRadius: 8,
     backgroundColor: '#EFEFEF',
     overflow: 'hidden',
   },
   picker: {
     height: 48,
     width: '100%',
   },

   // T&C
   tcRow: {
     flexDirection: 'row',
     alignItems: 'center',
     marginTop: 6,
     marginBottom: 16,
   },
   tcBox: {
     width: 18,
     height: 18,
     borderRadius: 4,
     borderWidth: 1,
     borderColor: '#A9A9A9',
     backgroundColor: '#FFF',
     alignItems: 'center',
     justifyContent: 'center',
     marginRight: 10,
   },
   tcBoxChecked: {
     backgroundColor: '#4CAF50',
     borderColor: '#4CAF50',
   },
   tcTick: {
     color: '#FFF',
     fontWeight: '700',
     fontSize: 12,
     lineHeight: 12,
   },
   tcLink: {
     color: '#2A64F6',
     fontSize: 14,
   },

   // Buttons (inside card)
   buttonsStack: {
     marginTop: 4,
   },
   btnGap: {
     marginTop: 10,
   },
   outlinedBtn: {
     marginTop: 10,
     borderWidth: 1.5,
     borderColor: '#6A1B9A',
     borderRadius: 8,
     height: 48,
     alignItems: 'center',
     justifyContent: 'center',
   },
   outlinedBtnText: {
     color: '#6A1B9A',
     fontWeight: '600',
     fontSize: 16,
   },

   // Tabs
   tabsWrap: {
     flexDirection: 'row',
     backgroundColor: '#FFF',
     borderRadius: 10,
     borderWidth: 1,
     borderColor: '#E5E5E5',
     overflow: 'hidden',
     marginBottom: 12,
   },
   tabBtn: {
     flex: 1,
     paddingVertical: 12,
     alignItems: 'center',
     justifyContent: 'center',
     backgroundColor: '#FFF',
   },
   tabBtnActive: {
     backgroundColor: '#F2F7FF',
     borderColor: '#CFE1FF',
   },
   tabText: {
     color: '#444',
     fontWeight: '600',
   },
   tabTextActive: {
     color: '#2A64F6',
     fontWeight: '700',
   },

   // Detail cards
   detailCard: {
     backgroundColor: '#FFF',
     borderRadius: 12,
     borderWidth: 1,
     borderColor: '#E5E5E5',
     padding: 12,
     marginBottom: 12,
     flexDirection: 'row',
   },
   detailLeftCol: {
     width: 140,
     backgroundColor: '#C62828',
     borderRadius: 8,
     paddingVertical: 8,
     paddingHorizontal: 10,
     marginRight: 10,
   },
   leftCell: {
     color: '#FFF',
     marginVertical: 8,
     fontSize: 13,
     fontWeight: '600',
   },
   detailRightCol: {
     flex: 1,
     paddingVertical: 8,
     paddingRight: 6,
   },
   rightTopLink: {
     color: '#2A64F6',
     fontWeight: '700',
     marginVertical: 8,
     fontSize: 14,
   },
   rightCell: {
     color: '#333',
     marginVertical: 8,
     fontSize: 14,
   },
   actionChip: {
     alignSelf: 'flex-start',
     paddingHorizontal: 12,
     paddingVertical: 8,
     backgroundColor: '#F3F3F3',
     borderRadius: 6,
     borderWidth: 1,
     borderColor: '#D6D6D6',
     marginTop: 4,
   },
   actionChipText: {
     color: '#6B6B6B',
     fontWeight: '600',
   },
   errorText: {
  marginTop: 6,
  fontSize: 12,
  lineHeight: 16,
  color: '#D32F2F', // red
},
 });
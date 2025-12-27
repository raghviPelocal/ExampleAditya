import { StyleSheet } from 'react-native';

export default (colors: any) =>
 StyleSheet.create({
   root: {
     flex: 1,
     backgroundColor: 'rgba(0,0,0,0.25)', // dim backdrop like a modal page
     justifyContent: 'center',
     alignItems: 'center',
     padding: 16,
   },
   card: {
     width: '92%',
     backgroundColor: '#fff',
     borderRadius: 14,
     paddingVertical: 32,
     paddingHorizontal: 24,
     borderWidth: 1,
     borderColor: '#E6E6E6',
     shadowColor: '#000',
     shadowOpacity: 0.08,
     shadowRadius: 12,
     shadowOffset: { width: 0, height: 6 },
     elevation: 3,
   },
   title: {
     fontSize: 18,
     fontWeight: '700',
     color: '#333',
     textAlign: 'center',
     marginBottom: 12,
   },
   sub: {
     textAlign: 'center',
     color: '#666',
     fontSize: 15,
     lineHeight: 22,
     marginBottom: 24,
   },
   bold: {
     fontWeight: '700',
     color: '#333',
   },
   quote: {
     fontWeight: '700',
   },
   cta: {
     alignSelf: 'center',
     marginTop: 4,
     paddingVertical: 12,
   },
 });
// components/BankingOfferModal/index.tsx
import React from 'react';
import {
 Modal,
 View,
 Text,
 Image,
 TouchableOpacity,
 StyleSheet,
 Platform,
} from 'react-native';

type Props = {
 visible: boolean;
 onClose: () => void;
 onQualify: () => void;
 onDisqualify: () => void;
 // Optional: provide a gauge/score image (PNG/SVG rendered as image)
 gaugeSource?: any;
 // Optional theming overrides
 qualifyColor?: string;     // default green
 disqualifyColor?: string;  // default purple
};

const BankingOfferModal: React.FC<Props> = ({
 visible,
 onClose,
 onQualify,
 onDisqualify,
 gaugeSource,
 qualifyColor = '#70B865',
 disqualifyColor = '#7C2279',
}) => {
 return (
   <Modal
     visible={visible}
     animationType="fade"
     transparent
     statusBarTranslucent
     onRequestClose={onClose}
   >
     <View style={styles.backdrop}>
       <View style={styles.card}>
         

         {/* Messages */}
         <Text style={styles.redLine}>Customer is new to credit</Text>
         <Text style={styles.blueLine}>Hence no offer available.</Text>
         <Text style={styles.greyNote}>
           Please Qualify or Disqualify the lead
         </Text>

         {/* Actions */}
         <TouchableOpacity
           style={[styles.actionBtn, { backgroundColor: disqualifyColor }]}
           activeOpacity={0.85}
           onPress={onDisqualify}
         >
           <Text style={styles.btnText}>Disqualify</Text>
         </TouchableOpacity>

         <TouchableOpacity
           style={[styles.actionBtn, { backgroundColor: qualifyColor }]}
           activeOpacity={0.85}
           onPress={onQualify}
         >
           <Text style={styles.btnText}>Qualify</Text>
         </TouchableOpacity>
       </View>
     </View>
   </Modal>
 );
};

export default BankingOfferModal;

const styles = StyleSheet.create({
 backdrop: {
   flex: 1,
   backgroundColor: 'rgba(0,0,0,0.35)',
   alignItems: 'center',
   justifyContent: 'center',
   paddingHorizontal: 16,
 },
 card: {
   width: '100%',
   backgroundColor: '#FFFFFF',
   borderRadius: 12,
   paddingVertical: 16,
   paddingHorizontal: 16,
   borderWidth: 1,
   borderColor: '#E3E3E3',
   ...Platform.select({
     ios: {
       shadowColor: '#000',
       shadowOpacity: 0.08,
       shadowRadius: 10,
       shadowOffset: { width: 0, height: 4 },
     },
     android: { elevation: 4 },
   }),
 },
 title: {
   fontSize: 22,
   fontWeight: '700',
   color: '#B12B2B', // slightly reddish as in figma
   textAlign: 'center',
   marginBottom: 10,
 },
 gaugeWrap: {
   alignItems: 'center',
   marginBottom: 12,
 },
 gaugeImg: {
   width: 220,
   height: 90,
 },
 gaugePlaceholder: {
   width: 220,
   height: 90,
   borderRadius: 12,
   backgroundColor: '#F2F2F2',
 },
 redLine: {
   color: '#C62828',
   fontSize: 18,
   fontWeight: '700',
   textAlign: 'center',
   marginTop: 4,
 },
 blueLine: {
   color: '#2F55D4',
   fontSize: 17,
   fontWeight: '700',
   textAlign: 'center',
   marginTop: 6,
 },
 greyNote: {
   color: '#6E6E6E',
   fontSize: 17,
   textAlign: 'center',
   marginTop: 10,
   marginBottom: 14,
 },
 actionBtn: {
   height: 46,
   borderRadius: 6,
   alignItems: 'center',
   justifyContent: 'center',
   marginTop: 10,
 },
 btnText: {
   color: '#FFFFFF',
   fontSize: 16,
   fontWeight: '700',
 },
});
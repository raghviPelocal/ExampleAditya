// PreApproveOfferModal.tsx
import React from 'react';
import { Modal, View, Text, TouchableOpacity, Platform } from 'react-native';

type Props = {
 visible: boolean;
 onCancel: () => void; // left button
 onNo: () => void;     // middle button
 onYes: () => void;    // right button
};

const PreApproveOfferModal: React.FC<Props> = ({
 visible,
 onCancel,
 onNo,
 onYes,
}) => {
 return (
   <Modal
     transparent
     visible={visible}
     animationType="fade"
     statusBarTranslucent
   >
     {/* Dimmed backdrop */}
     <View
       style={{
         flex: 1,
         backgroundColor: 'rgba(0,0,0,0.45)',
         alignItems: 'center',
         justifyContent: 'center',
         paddingHorizontal: 20,
       }}
     >
       {/* Card */}
       <View
         style={{
           width: '100%',
           maxWidth: 420,
           backgroundColor: '#fff',
           borderRadius: 16,
           paddingHorizontal: 20,
           paddingTop: 22,
           paddingBottom: 16,
           // subtle shadow
           ...Platform.select({
             ios: {
               shadowColor: '#000',
               shadowOpacity: 0.15,
               shadowRadius: 10,
               shadowOffset: { width: 0, height: 6 },
             },
             android: { elevation: 8 },
           }),
         }}
       >
         {/* Title */}
         <Text
           style={{
             fontSize: 16,
             fontWeight: '600',
             textAlign: 'center',
             color: '#1a1a1a',
             lineHeight: 22,
             marginBottom: 18,
           }}
         >
           Want to check{'\n'}Pre‑Approved / Pre‑Qualified Offer
         </Text>

         {/* Buttons row */}
         <View
           style={{
             flexDirection: 'row',
             justifyContent: 'space-between',
             marginTop: 6,
           }}
         >
           {/* Cancel */}
           <TouchableOpacity
             activeOpacity={0.8}
             onPress={onCancel}
             style={{
               flex: 1,
               height: 46,
               borderRadius: 10,
               backgroundColor: '#7C2279',
               alignItems: 'center',
               justifyContent: 'center',
               marginRight: 10,
             }}
           >
             <Text style={{ color: '#ffffff', fontWeight: '700' }}>Cancel</Text>
           </TouchableOpacity>

           {/* NO */}
           <TouchableOpacity
             activeOpacity={0.8}
             onPress={onNo}
             style={{
               flex: 1,
               height: 46,
               borderRadius: 10,
               backgroundColor: '#7C2279', // purple like app
               alignItems: 'center',
               justifyContent: 'center',
               marginHorizontal: 10,
             }}
           >
             <Text style={{ color: '#fff', fontWeight: '700' }}>NO</Text>
           </TouchableOpacity>

           {/* YES */}
           <TouchableOpacity
             activeOpacity={0.8}
             onPress={onYes}
             style={{
               flex: 1,
               height: 46,
               borderRadius: 10,
               backgroundColor: '#70B865', // green like app
               alignItems: 'center',
               justifyContent: 'center',
               marginLeft: 10,
             }}
           >
             <Text style={{ color: '#fff', fontWeight: '700' }}>YES</Text>
           </TouchableOpacity>
         </View>
       </View>
     </View>
   </Modal>
 );
};

export default PreApproveOfferModal;
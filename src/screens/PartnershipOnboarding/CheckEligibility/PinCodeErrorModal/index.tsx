// PincodeServiceabilityModal.tsx
import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';

type Props = {
 visible: boolean;
 onClose?: () => void;           // optional backdrop/Close handler
 onDisqualify: () => void;
 onEdit: () => void;
 onProceed: () => void;
};

const PincodeErrorModal: React.FC<Props> = ({
 visible,
 onClose,
 onDisqualify,
 onEdit,
 onProceed,
}) => {
 return (
   <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
     {/* Backdrop */}
     <TouchableOpacity
       activeOpacity={1}
       style={{
         flex: 1,
         backgroundColor: 'rgba(0,0,0,0.45)',
         justifyContent: 'center',
         alignItems: 'center',
         paddingHorizontal: 16,
       }}
       onPress={onClose}
     >
       {/* Card */}
       <TouchableOpacity
         activeOpacity={1}
         onPress={() => {}}
         style={{
           width: '100%',
           maxWidth: 520,
           backgroundColor: '#FFFFFF',
           borderRadius: 12,
           borderWidth: 1,
           borderColor: '#E6E6E6',
           padding: 16,
           shadowColor: '#000',
           shadowOpacity: 0.15,
           shadowRadius: 12,
           shadowOffset: { width: 0, height: 6 },
           elevation: 6,
         }}
       >
         {/* Icon circle */}
         <View
           style={{
             alignSelf: 'center',
             width: 64,
             height: 64,
             borderRadius: 32,
             backgroundColor: '#FF3B30',
             alignItems: 'center',
             justifyContent: 'center',
             marginTop: 8,
             marginBottom: 12,
           }}
         >
           <Text style={{ color: '#fff', fontSize: 36, fontWeight: '800', marginTop: -2 }}>!</Text>
         </View>

         {/* Title + subtitle */}
         <Text
           style={{
             textAlign: 'center',
             fontSize: 18,
             fontWeight: '700',
             color: '#333333',
             marginBottom: 6,
           }}
         >
           Pincode Not Serviceable
         </Text>
         <Text
           style={{
             textAlign: 'center',
             fontSize: 14,
             color: '#6B7280',
             marginBottom: 16,
           }}
         >
           Please proceed accordingly
         </Text>

         {/* Buttons row */}
         <View
           style={{
             flexDirection: 'row',
             justifyContent: 'space-between',
             columnGap: 10,
             marginTop: 4,
           }}
         >
           {/* Disqualify (purple) */}
           <TouchableOpacity
             onPress={onDisqualify}
             style={{
               flex: 1,
               backgroundColor:'#7C2279', // purple
               paddingVertical: 12,
               borderRadius: 8,
               alignItems: 'center',
             }}
           >
             <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Disqualify</Text>
           </TouchableOpacity>

           {/* Edit (neutral) */}
           <TouchableOpacity
             onPress={onEdit}
             style={{
               flex: 1,
               backgroundColor: '#70B865', // light gray
               paddingVertical: 12,
               borderRadius: 8,
               alignItems: 'center',
             }}
           >
             <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Edit</Text>
           </TouchableOpacity>

           {/* Proceed (green) */}
           <TouchableOpacity
             onPress={onProceed}
             style={{
               flex: 1,
               backgroundColor: '#70B865', // green
               paddingVertical: 12,
               borderRadius: 8,
               alignItems: 'center',
             }}
           >
             <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Proceed</Text>
           </TouchableOpacity>
         </View>
       </TouchableOpacity>
     </TouchableOpacity>
   </Modal>
 );
};

export default PincodeErrorModal;
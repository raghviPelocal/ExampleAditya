import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';

const AddCoApplicantModal = ({ visible, onClose, onYes }) => (
  <Modal
    transparent
    visible={visible}
    animationType="fade"
    onRequestClose={onClose}
  >
    <View
      style={{
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.20)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          backgroundColor: 'white',
          borderRadius: 10,
          width: '85%',
          padding: 30,
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#000000', marginBottom: 25 }}>
          Add Co-Applicant
        </Text>
        <View style={{ flexDirection: 'row', marginTop: 12 }}>
          <TouchableOpacity
            onPress={onClose}
            style={{
              borderColor: '#b3b3b3',
              borderWidth: 1,
              borderRadius: 4,
              paddingVertical: 10,
              paddingHorizontal: 35,
              marginRight: 14,
              backgroundColor: '#fff',
            }}
          >
            <Text style={{ color: '#232323', fontWeight: '600' }}>No</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onYes}
            style={{
              backgroundColor: '#70B865',
              borderRadius: 4,
              paddingVertical: 10,
              paddingHorizontal: 35,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Yes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

export default AddCoApplicantModal;

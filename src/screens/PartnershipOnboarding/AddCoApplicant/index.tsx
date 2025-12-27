import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import styles from './style';

const AddCoApplicantScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [pan, setPan] = useState('');
    const [dob, setDob] = useState('');
    const [pincode, setPincode] = useState('');
    const [gender, setGender] = useState('');

    // Handler functions for your buttons
    const handleVerifyAndAdd = () => {
        // Verification logic here
        navigation.navigate('CustomerList');

    };

    const handleModify = () => {
        // Modify logic here
    };
    const handleCheckOffer = () => {
        navigation.navigate('CheckOfferScreen');
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <SafeAreaView style={styles.mainContainer}>
                <View style={styles.bodyCard}>
                    <Text style={styles.title}>Add Co-Applicant</Text>
                    {/* Email */}
                    <CustomInputField
                        inputHeader={<><Text style={styles.redStar}>*</Text> Email</>}
                        value={email}
                        setValue={setEmail}
                        placeHolder="Enter Email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    {/* PAN Number */}
                    <CustomInputField
                        inputHeader={<><Text style={styles.redStar}>*</Text> PAN Number</>}
                        value={pan}
                        setValue={setPan}
                        placeHolder="Enter PAN Number"
                        autoCapitalize="characters"
                        maxLength={10}
                    />

                    {/* Date Of Birth */}
                    <CustomInputField
                        inputHeader={<><Text style={styles.redStar}>*</Text> Date Of Birth</>}
                        value={dob}
                        setValue={setDob}
                        placeHolder="DD-MM-YYYY"
                        keyboardType="numbers-and-punctuation"
                        maxLength={10}
                    />

                    {/* Pin Code */}
                    <CustomInputField
                        inputHeader={<><Text style={styles.redStar}>*</Text> Pin Code</>}
                        value={pincode}
                        setValue={setPincode}
                        placeHolder="Enter Pin Code"
                        keyboardType="number-pad"
                        maxLength={6}
                    />

                    {/* Gender */}
                    <CustomInputField
                        inputHeader={<><Text style={styles.redStar}>*</Text> Gender</>}
                        value={gender}
                        setValue={setGender}
                        placeHolder="Enter Gender"
                    />

                    {/* Buttons */}
                    <CustomButton
                        title="Verify & Add"
                        type={CUSTOM_BUTTON_TYPES.DEFAULT}
                        handleButtonPress={handleVerifyAndAdd}
                        buttonWidth="100%"
                        customButtonStyle={styles.actionButton}
                        buttonColor='#70B865'
                    />
                    <CustomButton
                        title="Modify"
                        type={CUSTOM_BUTTON_TYPES.DEFAULT}
                        handleButtonPress={handleModify}
                        buttonWidth="100%"
                        customButtonStyle={styles.actionButton}
                        buttonColor='#70B865'
                    />
                    <CustomButton
                        title="Check Offer"
                        type={CUSTOM_BUTTON_TYPES.DEFAULT}
                        handleButtonPress={handleCheckOffer}
                        buttonWidth="100%"
                        customButtonStyle={styles.actionButton}
                        buttonColor='#70B865'
                    />

                </View>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

export default AddCoApplicantScreen;

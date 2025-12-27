import React, { useState, useEffect, useMemo, useRef } from 'react';
import { View, Text, SafeAreaView, Keyboard, TouchableWithoutFeedback, ScrollView, Modal, Platform } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import AddCoApplicantModal from './AddCoApplicantModal';
import { rootState } from '@services/redux/rootState';
import getStyles from './style';
import { fetchVerifyPanCardDetails } from './Redux/sliceVerifyPanCardDetails';
import { fetchVerifyPincodeDetails } from './Redux/sliceVerifyPincodeDetails';
import TopRightActionButton from '@components/TopRightActionButton';
import { useTheme } from '@hooks/global/useTheme';
import PincodeErrorModal from './PinCodeErrorModal';
import { fetchUpdateLead } from './Redux/sliceUpdateLeadRequest';
import { ToastSuccess } from '@utils/ToastUtil';
import { useIsFocused } from '@react-navigation/native';



const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;

const CheckEligibilityScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  const startedHereRef = useRef(false);
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinServerMsg, setPinServerMsg] = useState<string>('');

  const [isPincodeModalVisible, setIsPincodeModalVisible] = useState(false);


  const [pan, setPan] = useState('');
  const [dob, setDob] = useState('');
  const [pincode, setPincode] = useState('');
  const [pinError, setPinError] = useState('');
  const [gender, setGender] = useState('');
  const [showModal, setShowModal] = useState(false);

  const { mobile, email, firstName } = useSelector((state: rootState) => state.reducerLeadForm);
  const mobileVerification = useSelector((state: rootState) => state.reducerMobileOtpVerification);
  const lead_id = mobileVerification?.verificationData?.data?.leadData?.id;

  const panVerifyState = useSelector((state: rootState) => state.reducerVerifyPanCardDetails);
  const isPanVerifying = panVerifyState?.isLoading === true;
  const panVerifyData = panVerifyState?.verificationData;

  const [panVerified, setPanVerified] = useState(false);
  const [dobVerified, setDobVerified] = useState(false);
  const [genderVerified, setGenderVerified] = useState(false);
  const [pinVerified, setPinVerified] = useState(false);

  const [middleName, setMiddleName] = useState('');
  const [digipin, setDigipin] = useState('');
  const [prospectType, setProspectType] = useState('Individual');
  const [isExistingCustomer, setIsExistingCustomer] = useState('No');
  const [preferredCommunication, setPreferredCommunication] = useState('SMS');


  // const allVerified = mobileVerified && emailVerified && panVerified && dobVerified && pinVerified && genderVerified;
  const allVerified = panVerified && dobVerified && pinVerified && genderVerified;
  const updateState = useSelector((state: rootState) => state.reducerUpdateLead);
  const isSaving = updateState?.isLoading === true;

  const draft = useSelector((state: rootState) => state.reducerLeadDraft.data);
  console.log('drafff data-------->>', draft);


  const {
    isLoading: isPincodeLoading,
    error: pincodeApiError,
    verificationData: pincodeData,
  } = useSelector((state: rootState) => state.reducerVerifyPincodeDetails || {});

  const panTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const value = (pan || '').toUpperCase();

    // clear any pending timer
    if (panTimerRef.current) clearTimeout(panTimerRef.current);

    // only when exactly 10 and matches regex, debounce-call API
    if (value.length === 10 && PAN_REGEX.test(value) && lead_id && firstName) {
      panTimerRef.current = setTimeout(() => {
        dispatch(
          fetchVerifyPanCardDetails({
            leadId: Number(lead_id),
            firstName: firstName,
            panNumber: value,
          })
        );
      }, 350);
    }
    return () => {
      if (panTimerRef.current) clearTimeout(panTimerRef.current);
    };
  }, [pan, lead_id, firstName, dispatch]);



  // Auto-fill DOB/Gender from PAN verify response (silent)
  useEffect(() => {
    const dobRaw = panVerifyData?.data?.result?.dob;
    const genderRaw = panVerifyData?.data?.result?.gender;

    if (dobRaw) {
      const [y, m, d] = String(dobRaw).split('-');
      if (y && m && d) setDob(`${d}-${m}-${y}`);
    }
    if (genderRaw) {
      const pretty = String(genderRaw).trim();
      setGender(pretty.charAt(0).toUpperCase() + pretty.slice(1).toLowerCase());
    }
    const panOk = panVerifyData?.statusCode === 200 && !!panVerifyData?.data?.result;
    setPanVerified(!!panOk);
    setDobVerified(Boolean(dobRaw));
    setGenderVerified(Boolean(genderRaw));
  }, [panVerifyData]);

  useEffect(() => {
    if (panVerified && dobVerified) {

      setTimeout(() => {
        ToastSuccess(
          "Successfull Validation!\nPan and DOB are verified successfully."
        )
      }, 800);
    }

  }, [panVerified, dobVerified]);
  // Pincode verify on change (what you already have)
  useEffect(() => {
    // clear old error while typing
    if (pincode.length < 6) {
      setPinError('');
      return;
    }
    // length is 6 → validate and call
    if (/^[0-9]{6}$/.test(pincode)) {
      setPinError('');
      dispatch(fetchVerifyPincodeDetails({ pincode: Number(pincode) }));
    } else {
      setPinError('Enter a valid Pincode');
    }
  }, [pincode, dispatch]);

  useEffect(() => {
    if (pinVerified) {

      setTimeout(() => {
        ToastSuccess(
          "Successfull Validation!\nPincode verified successfully."
        )
      }, 800);
    }

  }, [pinVerified]);



  useEffect(() => {
    // prefer server-provided message
    const serverMsg = pincodeData?.data?.resData?.error;
    if (serverMsg) {
      setPinError(serverMsg);
      setPinServerMsg(serverMsg);
      setIsPincodeModalVisible(true);
      return;
    }
    // fallback to slice error (network etc.)
    if (pincodeApiError) {
      setPinError(pincodeApiError);
      setPinServerMsg(pincodeApiError);
      setIsPincodeModalVisible(true);
      return;
    }
    // success / no error
    setPinError('');
    setPinServerMsg('');
    setIsPincodeModalVisible(false);
  }, [pincodeData, pincodeApiError]);

  const handlePinModalEdit = () => {
    setShowPinModal(false);
  };
  const handlePinModalProceed = () => {
    setShowPinModal(false);
    navigation.navigate('AddCoApplicantScreen');
  };
  const handlePinModalDisqualify = () => {
    setShowPinModal(false);
  };

  useEffect(() => {
    const ok = pincodeData?.statusCode === 200 && !pincodeData?.data?.resData?.error;
    setPinVerified(!!ok);
    if (!ok && pincode?.length === 6) setPinVerified(false);
  }, [pincodeData]);

  useEffect(() => {
    if (pincodeApiError) {
      setPinError(pincodeApiError);
      setIsPincodeModalVisible(true)
    }
  }, [pincodeApiError]);

  // useEffect(() => {
  //   if (updateState?.data?.statusCode === 200) {

  //     ToastSuccess(
  //       "Lead Updated Successfully"
  //     );
  //     setTimeout(() => {
  //       navigation.navigate('ApplicantDetailsScreen');
  //     }, 800);

  //     navigation.navigate('ApplicantDetailsScreen');
  //   }
  // }, [updateState?.data?.statusCode, navigation]);

  useEffect(() => {
    const ok = updateState?.data?.statusCode === 200;
    if (!ok) return;

    if (!startedHereRef.current || !isFocused) return;

    ToastSuccess("Lead Updated Successfully");
    startedHereRef.current = false;
    // dispatch(clearUpdateLead()); 

    navigation.navigate('ApplicantDetailsScreen');
  }, [updateState?.data?.statusCode, isFocused, navigation]);

  const handleVerify = () => {


    if (allVerified) {
      navigation.navigate('ApplicantDetailsScreen');
    } else {
      // handleVerify();
      ToastSuccess('Please complete all verifications first.');

    }
  };

  const handleSaveAndContinue = () => {
    if (!allVerified) return;
    startedHereRef.current = true;

    // dispatch(fetchUpdateLead({
    //   lead_id: Number(lead_id),
    //   first_name: firstName || '',
    //   last_name: draft?.last_name || '',
    //   email: draft?.email || '',
    //   product: draft?.product,
    //   varient: draft?.varient,
    //   sub_varient: draft?.sub_varient,
    //   pincode: Number(pincode),
    //   status: 'Pending',
    //   pan_number: pan,
    //   dob,
    //   gender,
    // }));
    dispatch(fetchUpdateLead({
      lead_id: Number(lead_id),
      first_name: firstName || '',
      middle_name: middleName,
      last_name: draft?.last_name || '',
      email: draft?.email || '',
      product: draft?.product,
      varient: draft?.varient,
      sub_varient: draft?.sub_varient,
      pincode: Number(pincode),
      digipin,
      status: 'Pending',
      pan_number: pan,
      dob,
      gender,
      prospect_type: prospectType,
      is_existing_customer: isExistingCustomer,
      preferred_communication: preferredCommunication,
    }));

  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.headerRight}>
          <TopRightActionButton title="Return to RM Journey" onPress={() => navigation.goBack()} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.title}>Additional Details</Text>

            {/* Mobile (read only) with tick */}
            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={
                  <>
                    <Text style={styles.redStar}>*</Text> Mobile Number
                  </>
                }
                value={mobile || ''}
                editable={false}
                customInputWrapperStyle={styles.disabledInput}
                customInputTextStyle={styles.disabledInputText}
              />
              <View style={styles.verifiedDot}>
                <Text style={styles.verifiedTick}>✓</Text>
              </View>
            </View>

            {/* Email (read only) with tick */}
            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={
                  <>
                    <Text style={styles.redStar}>*</Text> Email ID
                  </>
                }
                value={email || ''}
                editable={false}
                customInputWrapperStyle={styles.disabledInput}
                customInputTextStyle={styles.disabledInputText}
              />
              <View style={styles.verifiedDot}>
                <Text style={styles.verifiedTick}>✓</Text>
              </View>
            </View>

            {/* Middle Name */}
            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader="Middle Name"
                value={middleName}
                setValue={setMiddleName}
                placeHolder="Enter Middle Name"
              />
            </View>

            {/* Digipin */}
            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={<><Text style={styles.redStar}>*</Text> Digipin</>}
                value={digipin}
                setValue={setDigipin}
                placeHolder="Enter Digipin"
              />
            </View>

            {/* Prospect Type Dropdown */}
            <View style={styles.inputRow}>
              <Text style={styles.dropdownLabel}>Prospect Type</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={prospectType}
                  onValueChange={(v) => setProspectType(v)}
                  style={styles.picker}
                  {...(Platform.OS === 'android' ? { dropdownIconColor: '#111' } : {})}
                >
                  <Picker.Item label="Individual" value="Individual" />
                  <Picker.Item label="Non-Individual" value="Non-Individual" />
                </Picker>
              </View>
            </View>

            {/* Existing Customer Dropdown */}
            <View style={styles.inputRow}>
              <Text style={styles.dropdownLabel}>Is Existing Customer</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={isExistingCustomer}
                  onValueChange={(v) => setIsExistingCustomer(v)}
                  style={styles.picker}
                  {...(Platform.OS === 'android' ? { dropdownIconColor: '#111' } : {})}
                >
                  <Picker.Item label="No" value="No" />
                  <Picker.Item label="Yes" value="Yes" />
                </Picker>
              </View>
            </View>

            {/* Preferred Communication Dropdown */}
            <View style={styles.inputRow}>
              <Text style={styles.dropdownLabel}>Preferred Communication</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={preferredCommunication}
                  onValueChange={(v) => setPreferredCommunication(v)}
                  style={styles.picker}
                  {...(Platform.OS === 'android' ? { dropdownIconColor: '#111' } : {})}
                >
                  <Picker.Item label="SMS" value="SMS" />
                  <Picker.Item label="Email" value="Email" />
                </Picker>
              </View>
            </View>

            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={<><Text style={styles.redStar}>*</Text> PAN Number</>}
                value={pan}
                setValue={(v) => {
                  setPan(v.toUpperCase());
                  if (v.length < 10) {
                    setPanVerified(false);
                    setDobVerified(false);
                    setGenderVerified(false);
                  }
                }}
                placeHolder="PAN Number"
                autoCapitalize="characters"
                maxLength={10}
                isLoading={isPanVerifying}
              />
              {panVerified && (
                <View style={styles.verifiedDot}>
                  <Text style={styles.verifiedTick}>✓</Text>
                </View>
              )}
            </View>

            {/* DOB (non-editable, auto-filled) */}
            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={
                  <>
                    <Text style={styles.redStar}>*</Text> Date Of Birth
                  </>
                }
                value={dob}
                editable={false}
                placeHolder="DD-MM-YYYY"
                customInputWrapperStyle={styles.disabledInput}
                customInputTextStyle={styles.disabledInputText}
              />
              {dobVerified && (
                <View style={styles.verifiedDot}>
                  <Text style={styles.verifiedTick}>✓</Text>
                </View>
              )}
            </View>

            <View style={styles.inputRow}>
              <CustomInputField
                inputHeader={<><Text style={styles.redStar}>*</Text> Pin Code</>}
                value={pincode}
                setValue={(v) => {
                  setPincode(v);
                  setPinVerified(false);
                }}
                placeHolder="Pin Code"
                keyboardType="number-pad"
                maxLength={6}
                error={pinError}
                isLoading={isPincodeLoading}
                onFocus={() => setPinError('')}
              />
              {pinVerified && (
                <View style={styles.verifiedDot}>
                  <Text style={styles.verifiedTick}>✓</Text>
                </View>
              )}
            </View>

            <View style={styles.inputRow}>
              <Text style={styles.genderLabel}>Gender</Text>
              <CustomInputField
                value={gender}
                editable={false}
                placeHolder="Gender"
                customInputWrapperStyle={styles.disabledInput}
                customInputTextStyle={styles.disabledInputText}
              />
              {genderVerified && (
                <View style={styles.verifiedDot}>
                  <Text style={styles.verifiedTick}>✓</Text>
                </View>
              )}
            </View>

            <View style={styles.buttonsStack}>

              <CustomButton
                title={allVerified ? 'Save & Continue' : 'Verify'}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                handleButtonPress={allVerified ? handleSaveAndContinue : handleVerify}
                buttonWidth="100%"
                buttonColor={colors.primary.buttonGreenNew}
                isLoading={allVerified ? isSaving : false}
              />

              <CustomButton
                title="Cancel"
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                handleButtonPress={() => navigation.goBack()}
                buttonWidth="100%"
                buttonColor={colors.primary.buttonPurple}
                customButtonStyle={styles.cancelBtn}
              />
            </View>
          </View>

          {/* Bottom spacer so last control isn’t hidden behind home indicator */}
          <View style={{ height: 24 }} />
        </ScrollView>

        <AddCoApplicantModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          onYes={() => {
            setShowModal(false);
            navigation.navigate('AddCoApplicantScreen');
          }}
        />

        <PincodeErrorModal
          visible={isPincodeModalVisible}
          onClose={() => setIsPincodeModalVisible(false)}
          onDisqualify={() => { setIsPincodeModalVisible(false); /* your flow */ }}
          onEdit={() => { setIsPincodeModalVisible(false); /* focus pincode input */ }}
          onProceed={() => { setIsPincodeModalVisible(false); /* navigate next */ }}
        />

      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default CheckEligibilityScreen;
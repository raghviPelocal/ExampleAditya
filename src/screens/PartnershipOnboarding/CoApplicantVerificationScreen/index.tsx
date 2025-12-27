import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Picker } from '@react-native-picker/picker';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import { useTheme } from '@hooks/global/useTheme';
import { rootState } from '@services/redux/rootState';
import getStyles from './style';
import { fetchCaVerifyPanCardDetails } from './Redux/sliceCaVerifyPanCardDetails';
import { ToastSuccess } from '@utils/ToastUtil';
import { fetchCaAddUpdateDetails, clearCaAddUpdateDetailsData } from './Redux/sliceCaAddUpdateDetails';
import { fetchCaApplicantsInfo } from '../ApplicantDetailsScreen/Redux/sliceCaApplicantsInfo';


import { selectActiveCaId, selectActiveCa } from '../../../../src/selectors/caVerification';
import { selectFormByCaId } from '../../../../src/selectors/coApplicantForm';
// import { upsertFormByCaId } from '../ApplicantDetails/Redux/sliceCoApplicantForm';

const formatIsoToDDMMYYYY = (iso?: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return d && m && y ? `${d}-${m}-${y}` : '';
};

const toTitle = (s?: string) =>
  (s ?? '').trim().replace(/^\w/, c => c.toUpperCase()).toLowerCase().replace(/^\w/, c => c.toUpperCase());

const CoApplicantVerificationScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const ca_id = useSelector(selectActiveCaId);
  const selectThisForm = useMemo(() => selectFormByCaId(ca_id), [ca_id]);
  const form = useSelector(selectThisForm);


  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [pan, setPan] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [relationship, setRelationship] = useState('');
  const [digipin, setDigipin] = useState('');
  const [pincode, setPincode] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [tnc, setTnc] = useState(true);

  useEffect(() => {
    if (!form) return;
    setName(form.name ?? '');
    setMobile(form.mobile ?? '');
    setEmail(form.email ?? '');
    setPan(form.pan ?? '');
    setDob(form.dob ?? '');
    setGender(form.gender ?? '');
    setRelationship(form.relationship ?? '');
    setDigipin(form.digipin ?? '');
    setPincode(form.pincode ?? '');
    setStateVal(form.state ?? '');
    setTnc(!!form.tnc);
  }, [form]);

  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    pan?: string;
    dob?: string;
    gender?: string;
    relationship?: string;
    pincode?: string;
    state?: string;
  }>({});

  const validate = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter name';
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) next.mobile = 'Please enter valid mobile number';
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i.test(email.trim()))
      next.email = 'Please enter a valid email address';
    if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan.trim()))
      next.pan = 'Please enter a valid PAN (e.g. ABCDE1234F)';
    if (!/^\d{2}-\d{2}-\d{4}$/.test(dob.trim()))
      next.dob = 'Please enter DOB in DD-MM-YYYY';
    if (!gender) next.gender = 'Please select gender';
    if (!relationship) next.relationship = 'Please select relationship';
    if (!/^\d{6}$/.test(pincode.trim()))
      next.pincode = 'Please enter a valid 6-digit pincode';
    if (!stateVal.trim()) next.state = 'Please enter state';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const panVerifyState = useSelector((s: rootState) => s.reducerCaVerifyPanCardDetails);
  const [panOk, setPanOk] = useState(false);
  const [verifiedPan, setVerifiedPan] = useState<string | null>(null);

  const addUpdate = useSelector((s: rootState) => s.reducerCaAddUpdateDetails);
  const isSaving = !!addUpdate?.isLoading;

  useEffect(() => {
    if (addUpdate.response?.statusCode === 200) {
      console.log('response from Add /Update CA API:', addUpdate.response);
    }
    if (addUpdate.error) {
      console.log('ERROR from Add /Update CA API:', addUpdate.error);


    }
  }, [addUpdate.response, addUpdate.error]);

  useEffect(() => {
  const res = addUpdate?.response;
  const ok =
    res?.statusCode === 200 &&
    (res?.data?.status === true || res?.data?.status === 'true');

  if (ok) {
    
    ToastSuccess(res?.message || 'Co-Applicant saved successfully.');

    const lid =
    leadIdForPan ?? activeCa?.lead_id;

  if (lid) {
    dispatch(fetchCaApplicantsInfo({ lead_id: Number(lid) }));
  }
    navigation.navigate('ApplicantDetailsScreen');
    dispatch(clearCaAddUpdateDetailsData());
    
  }
}, [addUpdate?.response]);


  const isVerifyingPan = !!panVerifyState?.isLoading;
  const activeCa = useSelector(selectActiveCa);

  const panVerified = useMemo(() => {
    const res = panVerifyState?.verificationData;
    const result = res?.data?.result;
    if (res?.statusCode !== 200 || !result) return false;


    return true;
  }, [panVerifyState?.verificationData]);


  const leadIdForPan = useSelector((s: rootState) => {
    if (activeCa?.lead_id) return Number(activeCa.lead_id);

    const resp = s.reducerCaMobileVerification?.verificationData?.data?.response;
    const row = Array.isArray(resp) ? resp[0] : resp;
    if (row?.lead_id) return Number(row.lead_id);

    const legacyLead = s.reducerMobileOtpVerification?.verificationData?.data?.leadData?.id;
    return legacyLead ? Number(legacyLead) : undefined;
  });

  const getFirstName = (full: string) => {
    const trimmed = (full || '').trim();
    if (!trimmed) return '';
    return trimmed.split(/\s+/)[0];
  };

  const handleSave = () => {
    console.log('save button trigger--->>');
    // if (!ca_id) return;
    // if (!validate()) return;

    // dispatch(
    //   upsertFormByCaId({
    //     ca_id,
    //     form: {
    //       name,
    //       mobile: mobile.trim(),
    //       email: email.trim(),
    //       pan: pan.trim().toUpperCase(),
    //       dob: dob.trim(),
    //       gender,
    //       relationship,
    //       digipin: digipin.trim(),
    //       pincode: pincode.trim(),
    //       state: stateVal.trim(),
    //       tnc,
    //     },
    //   })
    // );
  };

  const validateForPanVerify = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter name';
    if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan.trim().toUpperCase()))
      next.pan = 'Please enter a valid PAN (e.g. ABCDE1234F)';
    setErrors(prev => ({ ...prev, ...next }));
    return Object.keys(next).length === 0;
  };
  // const handleVerify = () => {
  //   if (!validateForPanVerify()) return;

  //   if (!ca_id || !leadIdForPan) {
  //     console.warn('Missing ca_id or leadId for PAN verify', { ca_id, leadIdForPan });
  //     return;
  //   }

  //   const payload = {
  //     leadId: Number(leadIdForPan),
  //     ca_id: Number(ca_id),
  //     firstName: name.trim().split(/\s+/)[0] || '',
  //     panNumber: pan.trim().toUpperCase(),
  //   };

  //   dispatch(fetchCaVerifyPanCardDetails(payload));
  // };

  // const handleVerify = () => {
  //   if (!validate()) return;

  //   if (!ca_id || !leadIdForPan) {
  //     console.warn('Missing ca_id or leadId for PAN verify', { ca_id, leadIdForPan });
  //     return;
  //   }

  //   const payload = {
  //     leadId: Number(leadIdForPan),
  //     ca_id: Number(ca_id),
  //     firstName: getFirstName(name),
  //     panNumber: pan.trim().toUpperCase(),
  //   };

  //   dispatch(fetchCaVerifyPanCardDetails(payload));
  // };


  const handleVerifyPanOnly = () => {
    if (!validateForPanVerify()) return;

    if (!ca_id || !leadIdForPan) {
      console.warn('Missing ca_id or leadId for PAN verify', { ca_id, leadIdForPan });
      return;
    }



    const payload = {
      leadId: Number(leadIdForPan),
      ca_id: Number(ca_id),
      firstName: name.trim().split(/\s+/)[0] || '',
      panNumber: pan.trim().toUpperCase(),
    };

    dispatch(fetchCaVerifyPanCardDetails(payload));
  };

  const handleSaveAndContinue = () => {
    if (!validate()) return;

    const payload = {
      lead_id: Number(leadIdForPan),
      ca_id: Number(ca_id),
      dob: dob.trim(),
      gender: gender.trim(),
      relationship_to_pa: relationship.trim(),
      digipin: (digipin || '').trim(),
      pincode: Number(pincode),
      state: stateVal.trim(),
    };
    console.log('Add CA payload', payload);

    dispatch(fetchCaAddUpdateDetails(payload));
  };


  const handlePrimary = () => {
    if (!panOk) return handleVerifyPanOnly();
    return handleSaveAndContinue();
  };
  useEffect(() => {
    const res = panVerifyState?.verificationData;
    const result = res?.data?.result;
    const ok = res?.statusCode === 200 && !!result;

    if (!ok) return;
    setPanOk(true);
    setVerifiedPan(pan.trim().toUpperCase());


    const filledDob = formatIsoToDDMMYYYY(result.dob);
    const filledGender = toTitle(result.gender);

    if (filledDob) setDob(filledDob);
    if (filledGender) setGender(filledGender);
    ToastSuccess('PAN and DOB verified successfully.');


  }, [panVerifyState?.verificationData, ca_id, dispatch, navigation]);

  useEffect(() => {
    const currentPan = pan.trim().toUpperCase();
    if (verifiedPan && currentPan !== verifiedPan) {
      setPanOk(false);
      // Optionally clear the auto-filled fields:
      // setDob('');
      // setGender('');
    }
  }, [pan, verifiedPan]);

  //   useEffect(() => {
  //   if (panVerified) {
  //     ToastSuccess('PAN and DOB verified successfully..');
  //   }
  // }, [panVerified]);

  useEffect(() => {
    const ok = panVerifyState?.verificationData?.statusCode === 200;
    if (ok) {

      console.log('okkkkkkkk')
    }
  }, [panVerifyState?.verificationData, navigation]);



  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Co - Applicant Verification</Text>

          {/* Mobile Number */}
          <View style={styles.inputRow}>
            <CustomInputField
              inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>Mobile Number</Text>}
              value={mobile}
              setValue={setMobile}
              keyboardType="number-pad"
              maxLength={10}
              placeHolder="Enter mobile number"
              customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

            />
            <View style={styles.verifiedDot}>
              <Text style={styles.verifiedTick}>✓</Text>
            </View>
          </View>

          {!!errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}

          {/* Email */}
          <View style={styles.inputRow}>
            <CustomInputField
              inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>Email ID</Text>}
              value={email}
              setValue={setEmail}
              keyboardType="email-address"
              placeHolder="Enter email"
              customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

            />
            <View style={styles.verifiedDot}>
              <Text style={styles.verifiedTick}>✓</Text>
            </View>
          </View>
          {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          {/* PAN */}
          <View style={styles.inputRow}>
            <CustomInputField
              inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>PAN Number</Text>}
              value={pan}
              setValue={setPan}
              autoCapitalize="characters"
              maxLength={10}
              placeHolder="ABCDE1234F"
              customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

            />
            {panOk && (
              <View style={styles.verifiedDot}>
                <Text style={styles.verifiedTick}>✓</Text>
              </View>
            )}
          </View>
          {!!errors.pan && <Text style={styles.errorText}>{errors.pan}</Text>}

          {/* DOB */}
          <View style={styles.inputRow}>
            <CustomInputField
              inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>Date Of Birth</Text>}
              value={dob}
              setValue={setDob}
              placeHolder="DD-MM-YYYY"
              keyboardType="numbers-and-punctuation"
              maxLength={10}
              customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

            />
            {panOk && (
              <View style={styles.verifiedDot}>
                <Text style={styles.verifiedTick}>✓</Text>
              </View>
            )}
          </View>
          {!!errors.dob && <Text style={styles.errorText}>{errors.dob}</Text>}

          {/* Gender */}
          <CustomInputField
            inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>Gender</Text>}
            value={gender}
            setValue={setGender}
            placeHolder="Male / Female / Other"
            autoCapitalize="words"
            customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}
          />
          {!!errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}

          {/* Relationship */}
          <Text style={styles.simpleLabel}><Text style={{ color: 'red' }}>* </Text>Relationship</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker selectedValue={relationship} onValueChange={setRelationship} style={styles.picker}>
              <Picker.Item label="Business Partner" value="Business Partner" />
              <Picker.Item label="Other" value="Other" />
            </Picker>
          </View>
          {!!errors.relationship && <Text style={styles.errorText}>{errors.relationship}</Text>}

          {/* Digipin */}
          <CustomInputField
            inputHeader={<Text>Digipin</Text>}
            value={digipin}
            setValue={setDigipin}
            placeHolder="Enter Digipin"
            customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

          />

          {/* Pincode */}
          <CustomInputField
            inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>Pincode</Text>}
            value={pincode}
            setValue={setPincode}
            keyboardType="number-pad"
            maxLength={6}
            placeHolder="6 digit pincode"
            customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

          />
          {!!errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}

          {/* State */}
          <CustomInputField
            inputHeader={<Text><Text style={{ color: 'red' }}>* </Text>State</Text>}
            value={stateVal}
            setValue={setStateVal}
            placeHolder="State"
            customInputWrapperStyle={[styles.inputBase, styles.inputNoClip]}

          />
          {!!errors.state && <Text style={styles.errorText}>{errors.state}</Text>}

          {/* T&C */}
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.tcRow}
            onPress={() => setTnc(prev => !prev)}
          >
            <View style={[styles.tcBox, tnc && styles.tcBoxChecked]}>
              {tnc ? <Text style={styles.tcTick}>✓</Text> : null}
            </View>
            <Text style={styles.tcLink}>Terms & Conditions</Text>
          </TouchableOpacity>

          {/* Buttons */}
          <View style={styles.buttonsStack}>
            <CustomButton
              title={panOk ? 'Save & Continue' : 'Verify'}
              isLoading={panOk ? isSaving : isVerifyingPan} 
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              buttonWidth="100%"
              handleButtonPress={handlePrimary}
            />
            <CustomButton
              title="Cancel"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonPurple}
              buttonWidth="100%"
              customButtonStyle={styles.cancelBtn}
              handleButtonPress={() => navigation.goBack()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CoApplicantVerificationScreen;

import React, { useEffect, useMemo, useState, useRef } from 'react';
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
import getStyles from './style';
import PersonalDetailsCard, { DetailItem } from './PersonalDetailsCard';
import BankingDetailsCard, { BankingDetailsCardProps } from './BankingDetailsCard';
import { useRoute } from '@react-navigation/native';
import { fetchCaMobileOtp, clearCaMobileVerificationData } from './Redux/sliceCaMobileVerification';
import { fetchCaEmailOtp, clearCaEmailVerificationData } from './Redux/sliceCaEmailVerification';
import { rootState } from '@services/redux/rootState';
import { ToastSuccess } from '@utils/ToastUtil';
import { selectActiveCa, selectActiveCaId } from '../../../../src/selectors/caVerification';
import { saveDraftForm } from './Redux/sliceCoApplicantForm';
import { buildTempKey } from './Redux/sliceCoApplicantForm';
import { fetchCaApplicantsInfo, clearCaApplicantsInfo } from './Redux/sliceCaApplicantsInfo';
import { selectCanonicalLeadId } from '../../../../src/selectors/lead';
import { useIsFocused } from '@react-navigation/native';
import { fetchCaApplicantProfile, clearCaApplicantProfile } from './Redux/sliceCaApplicantProfile';
import { fetchCaInitiateOffer, clearCaInitiateOffer } from './Redux/sliceCaInitiateOffer';
import { fetchCaApplicantBankList } from './Redux/sliceCaApplicantBankList';
import { CaApplicantBankListItem } from './Redux/sliceCaApplicantBankList';


const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/i;

type PersonCard = { title: string; data: DetailItem[] };

const toTitle = (s?: string) =>
  (s || "").trim().replace(/\b\w/g, c => c.toUpperCase());



const maskPan = (p?: string) => {
  const v = (p || '').toUpperCase();
  return v.length >= 10 ? `XXXXXX${v.slice(-4)}` : v || '—';
};

const looksEncryptedPan = (v?: string) =>
  typeof v === 'string' && v.includes(':');

const toDDMMYYYY = (s?: string) => {
  if (!s) return "—";
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split("-");
    return `${d}-${m}-${y}`;
  }
  return s;
};

const maskPanStrict = (p?: string) => {
  const v = String(p || '').toUpperCase();
  return /^[A-Z]{5}\d{4}[A-Z]$/.test(v) ? `XXXXXX${v.slice(-4)}` : '—';
};

const toDetailItems = (p: any, onNamePress?: () => void): DetailItem[] => ([
  { label: "Applicant / Co-Applicant", value: p?.name || "—", isLink: !!onNamePress, onPress: onNamePress },
  { label: "Role", value: p?.role || (p?.is_primary ? "Applicant" : "Co-Applicant") || "—" },
  { label: "Mobile Number", value: p?.mobile_no || p?.mobile || "—" },
  { label: "Email ID", value: p?.email || "—" },
  { label: 'PAN Number', value: maskPanStrict(p?.pan_number ?? p?.panNumner ?? p?.panNumber) },

  { label: "Date Of Birth", value: toDDMMYYYY(p?.dob) },
  { label: "Gender", value: p?.gender ? toTitle(String(p.gender)) : "—" },
  { label: "Pincode", value: String(p?.pincode ?? "—") },
]);

type Params = {
  initialTab?: 'personal' | 'banking';
  aaEnabled?: boolean;
};

const mask = (acc: string) =>
  acc.length > 4 ? `${'X'.repeat(Math.max(0, acc.length - 4))}${acc.slice(-4)}` : acc;

// Minimal type so TS is happy (omit callback props you’ll pass inline)
type BankingRow = Omit<
  BankingDetailsCardProps,
  'onLinkPress' | 'onToggleSoftDelete' | 'onViewPress' | 'onRefreshPress' | 'title'
>;

const STATIC_BANKING_ROWS: BankingRow[] = [
  {
    personName: 'Raghvi Bhatnagar',
    role: 'Applicant',
    bankName: 'UNION BANK OF INDIA',
    accountNumberMasked: mask('12345678904306'),
    linkLabel: 'Account Aggressor Link',
    status: '-',
    linkSentDate: '21/06/2025',
    responseReceivedDate: '22/06/2025',
    softDelete: false,
    pushBackStatus: '-',
  },
  {
    personName: 'Riya Bhatt',
    role: 'Co-Applicant',
    bankName: 'ICICI Bank',
    accountNumberMasked: mask('998877661201'),
    linkLabel: 'Account Aggressor Link',
    status: '-',
    linkSentDate: '21/06/2025',
    responseReceivedDate: '—',
    softDelete: false,
    pushBackStatus: '-',
  },
];

const maskAccount = (acc?: string) =>
  typeof acc === 'string' && acc.length > 4
    ? `${'X'.repeat(Math.max(0, acc.length - 4))}${acc.slice(-4)}`
    : acc || '—';

const fmtDate = (isoOrDDMMYYYY?: string) => {
  if (!isoOrDDMMYYYY) return '—';
  // API gives "20/01/2025" or ISO like "2025-08-20T10:38:09.771Z"
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(isoOrDDMMYYYY)) return isoOrDDMMYYYY.replace(/\//g, '/'); // already dd/mm/yyyy
  const d = new Date(isoOrDDMMYYYY);
  if (isNaN(d.getTime())) return '—';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

const ApplicantDetailsScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();

  const route = useRoute();
  const { initialTab = 'personal' } = (route.params || {}) as Params;

  const [activeTab, setActiveTab] = useState<'personal' | 'banking'>(initialTab);

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [pan, setPan] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [relationship, setRelationship] = useState('');
  const [digipin, setDigipin] = useState('');
  const [pincode, setPincode] = useState('');
  const [state, setState] = useState('');
  const [prefilledByProfile, setPrefilledByProfile] = useState(false);

  const onUserEdit = React.useCallback(() => {
    if (prefilledByProfile) setPrefilledByProfile(false);
  }, [prefilledByProfile]);

  const isFocused = useIsFocused();
  const resetForm = React.useCallback(() => {
    setName('');
    setMobile('');
    setEmail('');
    setPan('');
    setDob('');
    setGender('');
    setRelationship('');
    setDigipin('');
    setPincode('');
    setState('');
    setErrors({});
    setTnc(true);

    dispatch(clearCaEmailVerificationData());
    dispatch(clearCaMobileVerificationData());
    setPrefilledByProfile(false);
  }, [dispatch]);


  useEffect(() => {
    if (isFocused) {
      resetForm();
    }
  }, [isFocused, resetForm]);

  const normalizeProfile = (x: any) => ({
    name:
      x?.name ||
      `${x?.first_name || x?.firstName || ''} ${x?.middle_name || x?.middleName || ''} ${x?.last_name || x?.lastName || ''}`
        .replace(/\s+/g, ' ')
        .trim(),

    mobile_no: x?.mobile_no ?? x?.mobileNo ?? x?.mobile,
    email: x?.email,
    pan_number: x?.pan_number ?? x?.panNumner ?? x?.panNumber ?? x?.pan,
    dob: x?.dob,
    gender: x?.gender,
    relationship_to_pa: x?.relationship_to_pa,
    digipin: x?.digipin,
    pincode: x?.pincode ?? x?.pin_code ?? x?.pinCode,
    state: x?.state,
  });

  const fillFormFromProfile = (o: any) => {
    const fullName =
      o?.name ||
      `${o?.firstName || ''} ${o?.middleName || ''} ${o?.lastName || ''}`.replace(/\s+/g, ' ').trim();

    setName(fullName || '');
    setMobile(String(o?.mobile_no ?? o?.mobileNo ?? ''));
    setEmail(o?.email || '');
    // setPan(String(o?.pan_number ?? o?.panNumner ?? o?.panNumber ?? '').toUpperCase());
    const rawPanFromProfile = o?.pan_number ?? o?.panNumner ?? o?.panNumber ?? o?.pan;
    setPan(looksEncryptedPan(rawPanFromProfile) ? '' : String(rawPanFromProfile || '').toUpperCase());

    setDob(toDDMMYYYY(o?.dob));
    setGender(toTitle(o?.gender));
    setRelationship(o?.relationship_to_pa || '');
    setDigipin(String(o?.digipin ?? ''));
    setPincode(String(o?.pincode ?? ''));
    setState(String(o?.state ?? ''));
  };

  const getPanForApi = () => {
    if (PAN_REGEX.test((pan || '').trim().toUpperCase())) {
      return (pan || '').trim().toUpperCase();
    }

    const verified = panVerifyState?.verificationData?.data?.panNumber
      ?? panVerifyState?.verificationData?.data?.pan_number;

    if (PAN_REGEX.test(String(verified || '').toUpperCase())) {
      return String(verified).toUpperCase();
    }

    return null;
  };



  const leadId = useSelector(selectCanonicalLeadId);

  const leadIdCanonical = Number(useSelector(selectCanonicalLeadId) || 0);
  const leadIdFromOTP = Number(useSelector((s: rootState) => s.reducerMobileOtpVerification?.verificationData?.data?.leadData?.id) || 0);
  const leadForBankList = leadIdCanonical || leadIdFromOTP;


  // Banking list data
  const bankListState = useSelector((s: rootState) => s.reducerCaApplicantBankList);
  const bankItems = bankListState?.response?.data ?? [];

  const bankingRows = useMemo(() => {
    return bankItems.map(b => ({
      personName: b.ca_co_name || '—',
      role: b.applicant_type || '—',
      bankName: b.bank_name || '—',
      accountNumberMasked: maskAccount(b.account_number),
      linkLabel: 'Account Aggregator Link',
      status: b.status || '-',
      linkSentDate: fmtDate(b.created_at) || fmtDate(b.from_date),
      responseReceivedDate: b.status?.toLowerCase() === 'completed'
        ? fmtDate(b.updated_at) : '—',
      softDelete: !!b.is_deleted,
      pushBackStatus: b.push_back_status ?? '-',

      __raw: b,
    }));
  }, [bankItems]);

  // useEffect(() => {
  //   if (!leadId) return;
  //   dispatch(fetchCaApplicantsInfo({ lead_id: Number(leadId) }));
  // }, [dispatch, leadId]);

  const ca_id = useSelector(selectActiveCaId);
  const activeCa = useSelector(selectActiveCa);

  const applicantProfileData = useSelector(
    (s: rootState) => s.reducerCaApplicantProfile?.response?.data
  );

  const canShowCheckOffer = !!applicantProfileData;


  const infoState = useSelector((s: rootState) => s.reducerCaApplicantsInfo);
  console.log('infoState----->', infoState?.response)
  const applicantProfile = useSelector((s: rootState) => s.reducerCaApplicantProfile);

  const profileLoading = useSelector((s: rootState) => s.reducerCaApplicantProfile?.isLoading);
  const disableActions = !!profileLoading || !!prefilledByProfile;



  const { verificationData: mobileCaVerificationData, isLoading: isCaMobileLoading } =
    useSelector((state: rootState) => state.reducerCaMobileVerification);
  const { verificationData: emailCaVerificationData, isLoading: isCaEmailLoading } =
    useSelector((state: rootState) => state.reducerCaEmailVerification);

  const isLoading = isCaMobileLoading || isCaEmailLoading;

  const offerState = useSelector((s: rootState) => s.reducerCaInitiateOffer);
  const isInitiatingOffer = !!offerState?.isLoading;


  const mobileVerification = useSelector((state: rootState) => state.reducerMobileOtpVerification);
  const lead_id = mobileVerification?.verificationData?.data?.leadData?.id;


  const emailForOtp = email?.trim() || activeCa?.email || '';

  useEffect(() => {
    return () => {
      if (!leavingToCheckOffer.current) {
        dispatch(clearCaEmailVerificationData());
        dispatch(clearCaMobileVerificationData());
        // dispatch(clearCaApplicantsInfo());
      }
    };
  }, [dispatch]);

  useEffect(() => {
    if (activeTab === 'banking' && leadForBankList) {
      dispatch(fetchCaApplicantBankList({ lead_id: Number(leadForBankList) }));
    }
  }, [activeTab, leadForBankList, dispatch]);




  useEffect(() => {
    const res = applicantProfile?.response;
    if (!res?.data) return;

    const normalized = normalizeProfile(res.data);
    fillFormFromProfile(normalized);
    setPrefilledByProfile(true);
  }, [applicantProfile?.response]);


  useEffect(() => {
    if (lead_id) {
      console.log('lead_id inside applicants list---->>', lead_id)
      dispatch(fetchCaApplicantsInfo({ lead_id: Number(lead_id) }));
    }
    return () => {
      if (!leavingToCheckOffer.current) {
        dispatch(clearCaApplicantsInfo());
      }
    };
  }, [lead_id, dispatch]);

  const buildCardsFromInfo = (apiResponse?: any): PersonCard[] => {
    const d = apiResponse?.data;
    if (!d) return [];

    const user = d.userInfo || {};
    const pan = d.panInfo || {};
    const applicant = {
      id: leadId,
      name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || pan.name || "—",
      role: "Applicant",
      mobile: user.mobileNo || "—",
      email: user.email || "—",
      panNumner: pan.panNumner || pan.panNumber || "",
      dob: pan.dob,
      gender: pan.gender,
    };

    const cards: PersonCard[] = [
      {
        title: "Personal Details",
        data: toDetailItems(
          applicant,
          () => applicant.id && handleNamePress(Number(applicant.id), 'Applicant')
        ),
      }
    ];

    const list = d.coApplicants?.CoApplicantList || [];
    list.forEach((co: any, idx: number) => {
      cards.push({
        title: `Co-Applicant ${idx + 1}`,
        data: toDetailItems(
          { ...co, role: 'Co-Applicant' },
          () => co?.id && handleNamePress(Number(co.id), 'Co-Applicant')
        ),
      });
    });

    return cards;
  };



  const cards = useMemo<PersonCard[]>(
    () => buildCardsFromInfo(infoState?.response),
    [infoState?.response]
  );

  useEffect(() => {
    console.log('check lead id----->', lead_id);
    console.log('check ca id----->', ca_id);
    const okMobile =
      mobileCaVerificationData?.statusCode === 200 &&
      mobileCaVerificationData?.data?.status === true;

    if (!okMobile) return;
    if (!lead_id || !ca_id) return;
    if (!emailForOtp) return;

    const okEmailAlready =
      emailCaVerificationData?.statusCode === 200 &&
      emailCaVerificationData?.data?.status === true;

    if (okEmailAlready) return;

    dispatch(fetchCaEmailOtp({ email: emailForOtp, lead_id, ca_id }));
  }, [
    // mobileCaVerificationData,
    mobileCaVerificationData?.data?.status,
    emailCaVerificationData,
    lead_id,
    ca_id,
    emailForOtp,
    dispatch,
  ]);

  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    pan?: string;
    dob?: string;
    gender?: string;
    relationship?: string;
    digipin?: string;
    pincode?: string;
    state?: string;
  }>({});

  const clearError = (key: keyof typeof errors) =>
    setErrors(prev => ({ ...prev, [key]: undefined }));


  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const panVerifyState = useSelector((state: rootState) => state.reducerCaVerifyPanCardDetails);
  const isPanVerifying = panVerifyState?.isLoading === true;
  const panVerifyData = panVerifyState?.verificationData;



  const [tnc, setTnc] = useState(true);

  const handleNamePress = (relation_id: number, applicant_type: 'Applicant' | 'Co-Applicant') => {
    console.log('relation_id------->>', relation_id);
    console.log('applicant_type------->>', applicant_type);
    dispatch(clearCaApplicantProfile());
    dispatch(fetchCaApplicantProfile({ relation_id, applicant_type }));
  };


  const handleVerifyAndAdd = () => {
    const next: typeof errors = {};

    const nameOk = name.trim().length > 0;
    if (!nameOk) next.name = 'Please enter name';

    const mobileOk = /^[6-9]\d{9}$/.test(mobile.trim());
    if (!mobileOk) next.mobile = 'Please enter valid mobile number';

    const emailOk = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i.test(email.trim());
    if (!emailOk) next.email = 'Please enter a valid email address';

    const panOk = /^[A-Z]{5}\d{4}[A-Z]$/.test(pan.trim());
    if (!panOk) next.pan = 'Please enter a valid PAN (e.g. ABCDE1234F)';

    const dobOk = /^\d{2}-\d{2}-\d{4}$/.test(dob.trim());
    if (!dobOk) next.dob = 'Please enter DOB in DD-MM-YYYY';

    if (!gender) next.gender = 'Please select gender';
    if (!relationship) next.relationship = 'Please select relationship';

    const pinOk = /^\d{6}$/.test(pincode.trim());
    if (!pinOk) next.pincode = 'Please enter a valid 6‑digit pincode';

    if (!state.trim()) next.state = 'Please enter state';

    setErrors(next);

    if (!lead_id) {
      setErrors(prev => ({ ...prev, mobile: 'Lead ID missing in store' }));
      return;
    }

    if (Object.keys(next).length) return;

    const tempKey = buildTempKey(lead_id, mobile.trim(), email.trim() || undefined);
    console.log('tempKey-------->>', tempKey);
    dispatch(
      saveDraftForm({
        tempKey,
        form: {
          name,
          mobile: mobile.trim(),
          email: email.trim(),
          pan,
          dob,
          gender,
          relationship,
          digipin,
          pincode,
          state,
          tnc,
        },
      })
    );
    dispatch(clearCaEmailVerificationData());
    dispatch(clearCaMobileVerificationData());

    dispatch(fetchCaMobileOtp({
      lead_id: Number(lead_id),
      mobile: Number(mobile.trim()),
    }));
  };

  useEffect(() => {
    if (
      mobileCaVerificationData?.statusCode === 200 && mobileCaVerificationData?.data?.status &&
      emailCaVerificationData?.statusCode === 200 && emailCaVerificationData?.data?.status
    ) {
      ToastSuccess(
        "Verification Code Sent!\nVerification code has been sent to your contact's registered mobile number & email id."
      );
      setTimeout(() => {
        navigation.navigate('CaOtpVerificationScreen');
      }, 800);
    }
  }, [mobileCaVerificationData, emailCaVerificationData, navigation]);
  const leavingToCheckOffer = useRef(false);


  const handleCheckOffer = () => {
    const prof = applicantProfileData;
    if (!prof) return;

    const lead = Number(prof.lead_id ?? prof.id ?? 0);
    const panToSend = String(prof.pan_number || '').toUpperCase();
    const mobileToSend = Number(String(prof.mobile_no || '').replace(/\D/g, ''));

    if (!lead || !panToSend || !mobileToSend) {
      // keep your own toast style
      ToastSuccess('Missing details from Applicant Profile: lead / PAN / mobile.');
      return;
    }
    leavingToCheckOffer.current = true;

    dispatch(
      fetchCaInitiateOffer({
        lead_id: lead,
        pan_number: panToSend,
        mobile: mobileToSend,
      })
    );
  };


  useEffect(() => {
    const res = offerState?.response;
    const ok = res?.statusCode === 200 && res?.data?.status === true;
    if (ok) {
      navigation.navigate('CheckOfferScreen');
    }
  }, [offerState?.response, navigation]);




  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Additional Details</Text>

          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>Co‑Applicant Name</Text>
            }
            value={name}
            setValue={(v) => { onUserEdit(); setName(v); }}
            placeHolder="Enter full name"
            customInputWrapperStyle={styles.input}
          />
          {!!errors.name && <Text style={styles.errorText}>{errors.name}</Text>}


          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>Mobile Number</Text>
            }
            value={mobile}
            // setValue={setMobile}
            setValue={(v) => { onUserEdit(); setMobile(v); }}
            keyboardType="number-pad"
            maxLength={10}
            placeHolder="Enter mobile number"
            customInputWrapperStyle={styles.input}
          />
          {!!errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}


          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>Email ID</Text>
            }
            value={email}
            // setValue={setEmail}
            setValue={(v) => { onUserEdit(); setEmail(v); }}
            keyboardType="email-address"
            placeHolder="Enter email"
            customInputWrapperStyle={styles.input}
          />
          {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>PAN Number</Text>
            }
            value={pan}
            // setValue={setPan}
            setValue={(v) => { onUserEdit(); setPan(v); }}
            autoCapitalize="characters"
            maxLength={10}
            placeHolder="ABCDE1234F"
            customInputWrapperStyle={styles.input}
          />
          {!!errors.pan && <Text style={styles.errorText}>{errors.pan}</Text>}

          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>Date Of Birth</Text>
            }
            value={dob}
            // setValue={setDob}
            setValue={(v) => { onUserEdit(); setDob(v); }}
            placeHolder="DD‑MM‑YYYY"
            keyboardType="numbers-and-punctuation"
            maxLength={10}
            customInputWrapperStyle={styles.input}
          />
          {!!errors.dob && <Text style={styles.errorText}>{errors.dob}</Text>}


          <Text style={styles.simpleLabel}>Gender</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker
              selectedValue={gender}
              // onValueChange={setGender}
              onValueChange={(v) => { onUserEdit(); setGender(v as string); }}
              style={styles.picker}
            >
              <Picker.Item label="Male" value="Male" />
              <Picker.Item label="Female" value="Female" />
              <Picker.Item label="Other" value="Other" />
            </Picker>
          </View>
          {!!errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}


          <Text style={styles.simpleLabel}>Relationship</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker
              selectedValue={relationship}
              // onValueChange={setRelationship}
              onValueChange={(v) => { onUserEdit(); setRelationship(v as string); }}
              style={styles.picker}
            >
              <Picker.Item label="Business Partner" value="Business Partner" />
              <Picker.Item label="Other" value="Other" />
            </Picker>
          </View>
          {!!errors.relationship && <Text style={styles.errorText}>{errors.relationship}</Text>}


          <CustomInputField
            inputHeader={<Text>Digipin</Text>}
            value={digipin}
            setValue={setDigipin}
            placeHolder="Enter Digipin"
            customInputWrapperStyle={styles.input}
          />

          <CustomInputField
            inputHeader={
              <Text><Text style={styles.redStar}>* </Text>Pincode</Text>
            }
            value={pincode}
            setValue={(v) => { onUserEdit(); setPincode(v); }}
            keyboardType="number-pad"
            maxLength={6}
            placeHolder="6 digit pincode"
            customInputWrapperStyle={styles.input}
          />
          {!!errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}


          <CustomInputField
            inputHeader={
              <Text>State</Text>
            }
            value={state}
            setValue={setState}
            placeHolder="State"
            customInputWrapperStyle={styles.input}
          />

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

          <View style={styles.buttonsStack}>
            <CustomButton
              title="Verify & Add"
              isLoading={isLoading}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={disableActions ? '#D1D1D1' : colors.primary.buttonGreenNew}
              buttonWidth="100%"
              handleButtonPress={disableActions ? undefined : handleVerifyAndAdd}
            />
            <CustomButton
              title="Modify"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={disableActions ? '#D1D1D1' : colors.primary.buttonPurple}
              buttonWidth="100%"
              customButtonStyle={styles.btnGap}
              handleButtonPress={disableActions ? undefined : () => { }}

            />
            <TouchableOpacity
              style={[styles.outlinedBtn, isInitiatingOffer && { opacity: 0.6 }]}
              activeOpacity={0.8}
              disabled={isInitiatingOffer}
              onPress={handleCheckOffer}
            >
              <Text style={styles.outlinedBtnText}>
                {isInitiatingOffer ? 'Please wait…' : 'Check Offer'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabsWrap}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'personal' && styles.tabBtnActive]}
            onPress={() => setActiveTab('personal')}
          >
            <Text style={[styles.tabText, activeTab === 'personal' && styles.tabTextActive]}>
              Personal Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'banking' && styles.tabBtnActive]}
            onPress={() => setActiveTab('banking')}
          >
            <Text style={[styles.tabText, activeTab === 'banking' && styles.tabTextActive]}>
              Banking Details
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'banking' ? (
          <View>
            {bankListState?.isLoading ? (
              <Text style={{ textAlign: 'center', marginVertical: 12 }}>
                Loading bank details…
              </Text>
            ) : bankingRows.length === 0 ? (
              <Text style={{ textAlign: 'center', marginVertical: 12 }}>
                No bank details added yet.
              </Text>
            ) : (
              bankingRows.map((row, idx) => (
                <BankingDetailsCard
                  key={`${row.personName}-${row.role}-${idx}`}
                  personName={row.personName}
                  role={row.role}
                  bankName={row.bankName}
                  accountNumberMasked={row.accountNumberMasked}
                  linkLabel={row.linkLabel}
                  status={row.status}
                  linkSentDate={row.linkSentDate}
                  responseReceivedDate={row.responseReceivedDate}
                  softDelete={row.softDelete}
                  pushBackStatus={row.pushBackStatus}
                  onLinkPress={() => {
                    const url = row.__raw?.link;
                    if (!url) return; 
                    navigation.navigate('WebViewScreen', {
                      url,
                      title: `${row.bankName} Link`,
                    });
                  }}
                  onToggleSoftDelete={(next) => {
                    console.log('Soft delete ->', next, row.__raw?.id);
                    // dispatch soft delete later if needed
                  }}
                  onViewPress={() => {
                    navigation.navigate('AccountAndBankInformationScreen', { bankId: row.__raw?.id });
                  }}
                  onRefreshPress={() => {
                    console.log('Refresh pressed', row.__raw?.id);
                    // dispatch resend link later if needed
                  }}
                />
              ))
            )}
          </View>
        ) : (
          <>
            {cards.map((c, idx) => (
              <PersonalDetailsCard
                key={`${c.title}-${idx}`}
                title={c.title}
                data={c.data}
                actionLabel="Account Aggregator"
                onActionPress={() => navigation.navigate('BankingInformationScreen')}
              />
            ))}
          </>
        )}


        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ApplicantDetailsScreen;
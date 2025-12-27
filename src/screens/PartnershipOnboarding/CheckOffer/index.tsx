import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import { SafeAreaView, ScrollView, View, Text } from 'react-native';
import { useTheme } from '@hooks/global/useTheme';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import getStyles from './style';
import BankingOfferModal from './BankingOfferModal';
import { fetchCaGetOfferDetails } from './Redux/sliceCaGetOfferDetails';
import { fetchCaGetOffer1Rejected } from './Redux/sliceCaGetOffer1Rejected';
import { fetchCaGetOffer2Rejected } from './Redux/sliceCaGetOffer2Rejected';
import { fetchCaGetOffer1Accepted, clearCaGetOffer1Accepted } from './Redux/sliceCaGetOffer1Accepted';
import { fetchUpdateLead, clearUpdateLead } from '../CheckEligibility/Redux/sliceUpdateLeadRequest';
import { ToastSuccess } from '@utils/ToastUtil';
import { ToastError } from '@utils/ToastUtil';
import { fetchCaGetOffer2Accepted, clearCaGetOffer2Accepted } from './Redux/sliceCaGetOffer2Accepted';


const inr = (x?: string | number) => {
  const n = Number(x || 0);
  return `₹ ${n.toLocaleString('en-IN')}`;
};

const toYYYYMMDD = (v?: string) => {
  if (!v) return '';
  const s = String(v).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{2}-\d{2}-\d{4}$/.test(s)) {
    const [dd, mm, yyyy] = s.split('-');
    return `${yyyy}-${mm}-${dd}`;
  }
  return '';
};

const normalizeGender = (g?: string) => {
  const v = String(g || '').trim().toLowerCase();
  if (!v) return '';
  if (v.startsWith('m')) return 'Male';
  if (v.startsWith('f')) return 'Female';
  return 'Other';
};

const CheckOfferScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();


  const [showModal, setShowModal] = useState(false);
  const [askedBureau, setAskedBureau] = useState(false);
  const [askedBanking, setAskedBanking] = useState(false);
  const acceptedByUserRef = React.useRef(false);


  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const uniqueId = useSelector(
    (s: rootState) => s.reducerCaInitiateOffer?.response?.data?.resData?.unique_id
  );
  const leadId = useSelector(
    (s: rootState) => s.reducerCaInitiateOffer?.response?.data?.leadId
  );


  const applicantProfileData = useSelector(
    (s: rootState) => s.reducerCaApplicantProfile?.response?.data
  );

  // const accept1 = useSelector((s: rootState) => s.reducerCaGetOffer1Accepted);
  // const isAccepting = !!accept1?.isLoading;

  const accept1 = useSelector((s: rootState) => s.reducerCaGetOffer1Accepted);
  const accept2 = useSelector((s: rootState) => s.reducerCaGetOffer2Accepted);
  const isAcceptingAny = !!accept1?.isLoading || !!accept2?.isLoading;

  const updateLeadState = useSelector((s: rootState) => s.reducerUpdateLead);




  // const handleAccept = (offerId: string) => {
  //   const lead = Number(leadId || applicantProfileData?.id || 0);
  //   const rawPan = String(applicantProfileData?.pan_number || '');
  //   const pan_number = rawPan.includes(':') ? rawPan : rawPan.toUpperCase();
  //   const mobile = Number(String(applicantProfileData?.mobile_no || '').replace(/\D/g, ''));
  //   if (!lead || !pan_number || !mobile) return;

  //   if (offerId.startsWith('bureau-')) {
  //     // Bureau offer -> offer2-accepted
  //     dispatch(fetchCaGetOffer2Accepted({ lead_id: lead, pan_number, mobile }));
  //   } else {
  //     // PA/PQ -> offer1-accepted (what you already had)
  //     dispatch(fetchCaGetOffer1Accepted({ lead_id: lead, pan_number, mobile }));
  //   }
  // };
  const handleAccept = (offerId: string) => {
    acceptedByUserRef.current = true;

    const lead = Number(leadId || applicantProfileData?.id || 0);
    const rawPan = String(applicantProfileData?.pan_number || '');
    const pan_number = rawPan.includes(':') ? rawPan : rawPan.toUpperCase();
    const mobile = Number(String(applicantProfileData?.mobile_no || '').replace(/\D/g, ''));
    if (!lead || !pan_number || !mobile) return;

    if (offerId.startsWith('bureau-')) {
      dispatch(fetchCaGetOffer2Accepted({ lead_id: lead, pan_number, mobile }));
    } else {
      dispatch(fetchCaGetOffer1Accepted({ lead_id: lead, pan_number, mobile }));
    }
  };

  useEffect(() => {
    dispatch(clearCaGetOffer1Accepted());
    dispatch(clearCaGetOffer2Accepted());
    dispatch(clearUpdateLead());
  }, [dispatch]);





  const draft: any = useSelector((s: rootState) => s.reducerLeadDraft.data);
  const requiredLoanAmt = useMemo(() => inr(draft?.loan_amount ?? 0), [draft?.loan_amount]);

  const offerState = useSelector((s: rootState) => s.reducerCaGetOfferDetails);
  const isLoadingDetails = !!offerState?.isLoading;

  const rejectState = useSelector((s: rootState) => s.reducerCaGetOffer1Rejected);
  const isLoadingReject = !!rejectState?.isLoading;

  const bankingRejectState = useSelector((s: rootState) => s.reducerCaGetOffer2Rejected);
  const isLoadingBankingReject = !!bankingRejectState?.isLoading;

  const infoState = useSelector((s: rootState) => s.reducerCaApplicantsInfo);
  console.log('infoState----->', infoState?.response)
  const panInfo = useSelector(
    (s: rootState) => s.reducerCaApplicantsInfo?.response?.data?.panInfo
  );



  useEffect(() => {
    console.log('lead_id--------->>',leadId);
    console.log('uniqueId--------->>',uniqueId);
    if (!uniqueId || !leadId) return;
    if (offerState?.response || offerState?.isLoading) return;
    dispatch(fetchCaGetOfferDetails({ lead_id: Number(leadId), unique_id: String(uniqueId) }));
  }, [uniqueId, leadId, dispatch]);

  const onPressCheckBureau = () => {
    // setShowModal(true);      
    setAskedBureau(true);

    const lead = Number(leadId || applicantProfileData?.id || 0);
    const pan_number = String(applicantProfileData?.pan_number || '').toUpperCase();
    const mobile = Number(String(applicantProfileData?.mobile_no || '').replace(/\D/g, ''));

    if (!lead || !pan_number || !mobile) return;
    dispatch(fetchCaGetOffer1Rejected({ lead_id: lead, pan_number, mobile }));
  };

  const onPressCheckBanking = () => {
    setAskedBanking(true);
    // const lead = Number(leadId || applicantProfileData?.id || 0);
    // const pan_number = String(applicantProfileData?.pan_number || '').toUpperCase();
    // const mobile = Number(String(applicantProfileData?.mobile_no || '').replace(/\D/g, ''));
    // if (!lead || !pan_number || !mobile) return;
    // dispatch(fetchCaGetOffer2Rejected({ lead_id: lead, pan_number, mobile }));
    navigation.navigate('ApplicantDetailsScreen', { initialTab: 'banking' });

  };

  useEffect(() => {
    const reqId = rejectState?.response?.data?.resData?.requestId;
    const ok = rejectState?.response?.statusCode === 200 && reqId && leadId;
    if (ok) {
      dispatch(fetchCaGetOfferDetails({ lead_id: Number(leadId), unique_id: String(reqId) }));
    }
  }, [rejectState?.response, leadId, dispatch]);

  useEffect(() => {
    const uid = bankingRejectState?.response?.data?.resData?.unique_id;
    const ok = bankingRejectState?.response?.statusCode === 200 && uid && leadId;
    if (ok) {
      dispatch(fetchCaGetOfferDetails({ lead_id: Number(leadId), unique_id: String(uid) }));
    }
  }, [bankingRejectState?.response, leadId, dispatch]);



  useEffect(() => {
    if (!acceptedByUserRef.current) return;

    const ok =
      accept1?.response?.statusCode === 200 ||
      accept2?.response?.statusCode === 200;

    if (!ok) return;

    const lead = Number(leadId || applicantProfileData?.id || 0);
    if (!lead) return;

    const rawPan = String(applicantProfileData?.pan_number || '');
    const pan_number = rawPan.includes(':') ? rawPan : rawPan.toUpperCase();

    const first_name = String(draft?.first_name ?? applicantProfileData?.first_name ?? '');
    const last_name = String(draft?.last_name ?? applicantProfileData?.last_name ?? '');
    const email = String(draft?.email ?? applicantProfileData?.email ?? '');

    const product = draft?.product as number | undefined;
    const varient = draft?.varient as number | undefined;
    const sub_varient = draft?.sub_varient as number | undefined;
    const pincode = Number(draft?.pincode ?? applicantProfileData?.pincode ?? 0);

    const panInfo = (infoState as any)?.response?.data?.panInfo || {};
    const dob = toYYYYMMDD(panInfo?.dob ?? (applicantProfileData as any)?.dob ?? (draft as any)?.dob ?? '');
    const gender = normalizeGender(panInfo?.gender ?? (applicantProfileData as any)?.gender ?? (draft as any)?.gender ?? '');

    dispatch(fetchUpdateLead({
      lead_id: lead,
      first_name,
      last_name,
      email,
      product,
      varient,
      sub_varient,
      pincode,
      status: 'Qualified',
      pan_number,
      dob,
      gender,
    }));
  }, [
    accept1?.response?.statusCode,
    accept2?.response?.statusCode,
    leadId,
    applicantProfileData,
    draft,
    infoState,
    dispatch,
  ]);

  useEffect(() => {
    console.log('updateLeadState?.data------>>', updateLeadState?.data);
    if (!acceptedByUserRef.current) return;
    console.log('before ok-------->>');
    const ok = updateLeadState?.data?.statusCode === 200;
    if (!ok) return;
    console.log('before toaster -------------------->>');

    ToastSuccess(updateLeadState?.data?.message ?? 'Lead updated successfully');
        console.log('after toaster -------------------->>');


    acceptedByUserRef.current = false;
    dispatch(clearCaGetOffer1Accepted());
    dispatch(clearCaGetOffer2Accepted());
    dispatch(clearUpdateLead());

    console.log('navigate to list page--------------------->>');
    navigation.navigate('ScreenLeadListing');
  }, [updateLeadState?.data?.statusCode, updateLeadState?.data?.message, dispatch, navigation]);




  const { pa, pq, hardstop } = useMemo(() => {
    const responses = offerState?.response?.data?.resData?.responses || [];
    const blockWithEligibility = responses.find((x: any) => x?.eligibility_response);
    return {
      pa: blockWithEligibility?.eligibility_response?.paOfferType,
      pq: blockWithEligibility?.eligibility_response?.pqOfferType,
      hardstop: blockWithEligibility?.hardstop_score,
    };
  }, [offerState?.response]);

  const standardOffers = useMemo(() => {
    const list: Array<{ id: string; label: string; amount: string }> = [];
    if (pa?.paOfferAmount) {
      list.push({
        id: 'preApproved',
        label: pa?.paTypeOfOffer || 'Pre-Approved Offer',
        amount: inr(pa?.paOfferAmount),
      });
    }
    if (pq?.pqOfferAmount) {
      list.push({
        id: 'preQualified',
        label: pq?.pqTypeOfOffer || 'Pre-Qualified Offer',
        amount: inr(pq?.pqOfferAmount),
      });
    }
    return list;
  }, [pa, pq]);



  const bureauOffers = useMemo(() => {
    const responses = offerState?.response?.data?.resData?.responses || [];
    const items: Array<{ id: string; label: string; amount: string }> = [];

    responses.forEach((block: any, idx: number) => {
      const er1 = block?.requestJson?.elligibility_response1;
      if (er1) {
        const label = er1?.typeOfOffer || 'BUREAU OFFER';
        const rawAmt = er1?.offer2 ?? er1?.maxOffer ?? 0;
        items.push({
          id: `bureau-${idx + 1}`,
          label,
          amount: inr(rawAmt),
        });
      }
    });

    return items;
  }, [offerState?.response]);






  useEffect(() => {
    if (!askedBanking || !offerState?.response) return;
    const responses = offerState.response?.data?.resData?.responses || [];
    const keys = responses.map((b: any) => ({
      top: Object.keys(b?.requestJson ?? {}),
      result: Object.keys(b?.result?.requestJson ?? {}),
    }));
    console.log('BANKING DEBUG KEYS:', keys);
  }, [askedBanking, offerState?.response]);

  const decileScore = useMemo(() => (hardstop ? `D${hardstop}` : '—'), [hardstop]);



  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <Text style={styles.congrats}>Congratulations</Text>

          <Text style={styles.decile}>Decile score &lt;{decileScore}&gt;</Text>
          <Text style={styles.subtitle}>
            {isLoadingDetails ? 'Fetching your offers…' : 'You’re eligible for below offers'}
          </Text>

          <View style={styles.offerList}>
            {standardOffers.length === 0 && !isLoadingDetails ? (
              <Text style={{ textAlign: 'center', marginVertical: 8 }}>
                No PA/PQ offers available yet.
              </Text>
            ) : null}

            {standardOffers.map(o => (
              <View key={o.id} style={styles.offerRow}>
                <View style={styles.offerLeft}>
                  <Text style={styles.offerAmount}>{o.amount}</Text>
                  <Text style={styles.offerLabel}>{o.label}</Text>
                </View>
                {/* <CustomButton
                  title="Accept & Proceed"
                  type={CUSTOM_BUTTON_TYPES.DEFAULT}
                  buttonColor={colors.primary.buttonGreenNew}
                  buttonWidth="48%"
                  isLoading={isAccepting}
                  disabled={isAccepting}
                  handleButtonPress={() => handleAccept(o.id)}
                /> */}
                <CustomButton
                  title="Accept & Proceed"
                  type={CUSTOM_BUTTON_TYPES.DEFAULT}
                  buttonColor={colors.primary.buttonGreenNew}
                  buttonWidth="48%"
                  isLoading={isAcceptingAny}
                  disabled={isAcceptingAny}
                  handleButtonPress={() => handleAccept(o.id)}
                />
              </View>
            ))}
          </View>

          <Text style={styles.notSatisfied}>Not Satisfied ?</Text>
          <CustomButton
            title={isLoadingReject ? 'Please wait…' : 'Check Bureau Offer'}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="100%"
            handleButtonPress={onPressCheckBureau}
            disabled={isLoadingReject}
            customButtonStyle={styles.ctaSpacing}
          />

          {askedBureau && (
            <>
              <Text style={[styles.subtitle, { marginTop: 12 }]}>
                {isLoadingDetails ? 'Fetching bureau offers…' : 'Bureau Offers'}
              </Text>

              <View style={styles.offerList}>
                {bureauOffers.length === 0 && !isLoadingDetails ? (
                  <Text style={{ textAlign: 'center', marginVertical: 8 }}>
                    No bureau offers available yet.
                  </Text>
                ) : null}

                {bureauOffers.map(o => (
                  <View key={o.id} style={styles.offerRow}>
                    <View style={styles.offerLeft}>
                      <Text style={styles.offerAmount}>{o.amount}</Text>
                      <Text style={styles.offerLabel}>{o.label}</Text>
                    </View>
                    {/* <CustomButton
                      title="Accept & Proceed"
                      type={CUSTOM_BUTTON_TYPES.DEFAULT}
                      buttonColor={colors.primary.buttonGreenNew}
                      buttonWidth="48%"
                      handleButtonPress={() => handleAccept(o.id)}
                    /> */}
                    <CustomButton
                      title="Accept & Proceed"
                      type={CUSTOM_BUTTON_TYPES.DEFAULT}
                      buttonColor={colors.primary.buttonGreenNew}
                      buttonWidth="48%"
                      isLoading={isAcceptingAny}
                      disabled={isAcceptingAny}
                      handleButtonPress={() => handleAccept(o.id)}
                    />
                  </View>
                ))}
              </View>
            </>
          )}

          <Text style={styles.notSatisfied}>Not Satisfied ?</Text>
          <CustomButton
            title={isLoadingReject ? 'Please wait…' : 'Check Banking Offer'}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="100%"
            handleButtonPress={onPressCheckBanking}
            disabled={isLoadingReject}
            customButtonStyle={styles.ctaSpacing}
          />
          {/* {askedBanking && (
            <>
              <Text style={[styles.subtitle, { marginTop: 12 }]}>
                {isLoadingDetails ? 'Fetching banking offers…' : 'Banking Offers'}
              </Text>

              <View style={styles.offerList}>
                {bankingOffers.length === 0 && !isLoadingDetails ? (
                  <Text style={{ textAlign: 'center', marginVertical: 8 }}>
                    No banking offers available yet.
                  </Text>
                ) : null}

                {bankingOffers.map(o => (
                  <View key={o.id} style={styles.offerRow}>
                    <View style={styles.offerLeft}>
                      <Text style={styles.offerAmount}>{o.amount}</Text>
                      <Text style={styles.offerLabel}>{o.label}</Text>
                    </View>
                    <CustomButton
                      title="Accept & Proceed"
                      type={CUSTOM_BUTTON_TYPES.DEFAULT}
                      buttonColor={colors.primary.buttonGreenNew}
                      buttonWidth="48%"
                      handleButtonPress={() => handleAccept(o.id)}
                    />
                  </View>
                ))}
              </View>
            </>
          )} */}

          <View style={styles.orWrap}>
            <Text style={styles.orText}>OR</Text>
          </View>
          <Text style={styles.requiredText}>
            Required Loan Amt? <Text style={styles.requiredAmt}>{requiredLoanAmt}</Text>
          </Text>

          <CustomButton
            title="Proceed with requested loan amount"
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="100%"
            handleButtonPress={() => { }}
            customButtonStyle={styles.bottomButton}
          />

          <BankingOfferModal
            visible={showModal}
            onClose={() => setShowModal(false)}
            onDisqualify={() => setShowModal(false)}
            onQualify={() => {
              setShowModal(false);
              // navigation.navigate('NtcFlowCompleteScreen');
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CheckOfferScreen;

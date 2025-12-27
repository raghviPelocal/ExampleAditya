import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import ComponentOtpView from '@components/ComponentOtpView';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import getStyles from './style';
import { fetchCaMobileOtpVerification, clearCaMobileOtpVerificationData } from './Redux/sliceCaMobileOtpVerification';
import { fetchCaEmailOtpVerification, clearCaEmailOtpVerificationData } from './Redux/sliceCaEmailOtpVerification';
import { fetchCaResendMobileOtp } from './Redux/sliceCaResendMobileOtp';
import { fetchCaResendEmailOtp } from './Redux/sliceCaResendEmailOtp';
import TopRightActionButton from '@components/TopRightActionButton';
import { useTheme } from '@hooks/global/useTheme';
import { ToastSuccess } from '@utils/ToastUtil';
import { selectActiveCaId, selectActiveCa } from '../../../../src/selectors/caVerification';
import { selectFormByCaId } from '../../../../src/selectors/coApplicantForm';


const CaOtpVerificationScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const dispatch = useDispatch();

  const [mobileOtp, setMobileOtp] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [mobileOtpError, setMobileOtpError] = useState(false);
  const [emailOtpError, setEmailOtpError] = useState(false);
  const [hasRequestedVerify, setHasRequestedVerify] = useState(false);




  const leadMobileVerificationData = useSelector((state: rootState) => state.reducerMobileOtpVerification);
  const lead_id = leadMobileVerificationData?.verificationData?.data?.leadData?.id;
  console.log('Main lead id--------->>', lead_id);

  const ca_id = useSelector(selectActiveCaId);
  const activeCa = useSelector(selectActiveCa);
  console.log('ca_id------->>', ca_id);
  console.log('activeCa------->>', activeCa);

  const selectThisForm = React.useMemo(() => selectFormByCaId(ca_id), [ca_id]);
  const form = useSelector(selectThisForm);
  console.log('form------->>', form);
  console.log('selectThisForm-------->>', selectThisForm);

  const caLeadIdFromSend = useSelector((s: rootState) => {
    const resp = s.reducerCaMobileVerification?.verificationData?.data?.response;
    const row = Array.isArray(resp) ? resp?.[0] : resp;
    return row?.lead_id;
  });

  const leadIdForVerify = useMemo(() => {
    return caLeadIdFromSend ?? activeCa?.lead_id ?? lead_id ?? null;
  }, [caLeadIdFromSend, activeCa?.lead_id, lead_id]);

  const mobileUsedForOtp = useSelector(
    (s: rootState) => s.reducerCaMobileVerification?.verificationData?.data?.mobile
  );
  const emailUsedForOtp = useSelector(
    (s: rootState) => s.reducerCaEmailVerification?.verificationData?.data?.email
  );

  const verifyMobile = useMemo(() => {
    return String(mobileUsedForOtp ?? form?.mobile ?? activeCa?.mobile_no ?? '').trim();
  }, [mobileUsedForOtp, form?.mobile, activeCa?.mobile_no]);

  const verifyEmail = useMemo(() => {
    return String(emailUsedForOtp ?? form?.email ?? activeCa?.email ?? '').trim();
  }, [emailUsedForOtp, form?.email, activeCa?.email]);

  const isValid10Digit = (v: string) => /^\d{10}$/.test(v);

  const formMobile = useMemo(() => {
    const m = (form?.mobile?.trim?.() || activeCa?.mobile_no || '').toString();
    return m;
  }, [form?.mobile, activeCa?.mobile_no]);

  const formEmail = useMemo(() => {
    return (form?.email?.trim?.() || activeCa?.email || '');
  }, [form?.email, activeCa?.email]);

  useEffect(() => {
    return () => {
      setEmailOtp('');
      setMobileOtp('');
    }
  }, []);

  useEffect(() => {
    console.log('Using formMobile:', formMobile);
    console.log('Using formEmail:', formEmail);
  }, [formMobile, formEmail]);


  const mobileOtpRef = useRef<any>(null);
  const emailOtpRef = useRef<any>(null);


  const mobileVerification = useSelector((state: rootState) => state.reducerCaMobileOtpVerification);
  const emailVerification = useSelector((state: rootState) => state.reducerCaEmailOtpVerification);

  const isMobileVerifying = useSelector((state: rootState) => state.reducerCaMobileOtpVerification.isLoading);
  const isEmailVerifying = useSelector((state: rootState) => state.reducerCaEmailOtpVerification.isLoading);
  const isVerifying = isMobileVerifying || isEmailVerifying;


  useEffect(() => {
    setHasRequestedVerify(false);
    dispatch(clearCaMobileOtpVerificationData());
    dispatch(clearCaEmailOtpVerificationData());

    setMobileOtp('');
    setEmailOtp('');
    setMobileOtpError(false);
    setEmailOtpError(false);
  }, [dispatch]);

  const navigatedRef = useRef(false);

  useEffect(() => {
    if (!hasRequestedVerify) return;
    // const mobileOk =
    //   mobileVerification?.verificationData?.statusCode === 200 &&
    //   mobileVerification?.verificationData?.data?.status;
    const emailOk =
      emailVerification?.verificationData?.statusCode === 200 &&
      emailVerification?.verificationData?.data?.status;

    // if (mobileOk && emailOk) {
    //   ToastSuccess(
    //     "Success!\nCongratulations! You have been successfully authenticated"
    //   );
    //   setTimeout(() => {
    //     navigation.navigate('CheckEligibilityScreen');
    //   }, 800);

    // }
    if (!navigatedRef.current && emailOk) {
      navigatedRef.current = true;

      ToastSuccess(
        "Success!\nCongratulations! You have been successfully authenticated"
      );

      setTimeout(() => {
        navigation.navigate('CoApplicantVerificationScreen');
      }, 800);
    }

    // if (mobileVerification.error) setMobileOtpError(true);
    // if (emailVerification.error) setEmailOtpError(true);
  }, [mobileVerification, emailVerification]);

  useEffect(() => {
    if (mobileOtp.length === 6) {
      setTimeout(() => {
        emailOtpRef.current?.focus();
      }, 100);
    }
  }, [mobileOtp]);

  const handleConfirm = () => {
    Keyboard.dismiss();
    console.log('trigger---->>');
    setMobileOtpError(false);
    setEmailOtpError(false);

    // if (mobileOtp.length !== 6) {
    //   setMobileOtpError(true);
    //   return;
    // }
    // if (emailOtp.length !== 6) {
    //   setEmailOtpError(true);
    //   return;
    // }
    if (!isValid10Digit(verifyMobile) || mobileOtp.length !== 6) {
      setMobileOtpError(true);
      return;
    }
    if (!verifyEmail || emailOtp.length !== 6) {
      setEmailOtpError(true);
      return;
    }
  setHasRequestedVerify(true);

    dispatch(fetchCaMobileOtpVerification({
      mobile: Number(verifyMobile),
      otp: Number(mobileOtp),
      lead_id: Number(leadIdForVerify),
      ca_id: Number(ca_id),
    }));

    if (lead_id && formEmail && ca_id) {
      dispatch(
        fetchCaEmailOtpVerification({
          lead_id: Number(lead_id),
          email: formEmail,
          otp: Number(emailOtp),
          ca_id: Number(ca_id),
        })
      );
    }
  };

  const handleResendMobileOtp = () => {
    if (formMobile) dispatch(fetchCaResendMobileOtp({ mobile: Number(formMobile) }));
  };

  const handleResendEmailOtp = () => {
    if (lead_id && formEmail) dispatch(fetchCaResendEmailOtp({ lead_id: Number(lead_id), email: formEmail, }));
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        {/* Top-right reusable button */}
        <View style={styles.headerRight}>
          <TopRightActionButton
            title="Return to RM Journey"
            onPress={() => navigation.goBack()}  
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Applicant Verification</Text>

          {/* Mobile section */}
          <Text style={styles.sectionHelper}>
            Please enter the verification code sent to your registered mobile number.
          </Text>

          <View style={styles.otpHolder}>
            <ComponentOtpView
              ref={mobileOtpRef}
              otpValue={mobileOtp}
              setOtpValue={setMobileOtp}
              otpError={mobileOtpError}
              errorMessage={mobileOtpError ? 'Invalid OTP' : ''}
            />
          </View>

          <TouchableOpacity onPress={handleResendMobileOtp}>
            <Text style={styles.resendLink}>Resend OTP?</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <Text style={styles.sectionHelper}>
            Please enter the verification code sent to your contact&apos;s registered email id.
          </Text>

          <View style={styles.otpHolder}>
            <ComponentOtpView
              ref={emailOtpRef}
              otpValue={emailOtp}
              setOtpValue={setEmailOtp}
              otpError={emailOtpError}
              errorMessage={emailOtpError ? 'Invalid OTP' : ''}
            />
          </View>

          <TouchableOpacity onPress={handleResendEmailOtp}>
            <Text style={styles.resendLink}>Resend OTP?</Text>
          </TouchableOpacity>

          <View style={styles.buttonsStack}>
            <CustomButton
              isLoading={isVerifying}
              title="Verify"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              handleButtonPress={handleConfirm}
              buttonWidth="100%"
              buttonColor={colors.primary.buttonGreenNew}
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
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default CaOtpVerificationScreen;

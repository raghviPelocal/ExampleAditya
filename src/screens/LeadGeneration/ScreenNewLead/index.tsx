import {
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
  View,
  Text,
} from 'react-native';
import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import FormInputField from '@components/FormInputField';
import { useForm } from 'react-hook-form';
import { useLocale } from '@hooks/global/useLocale';
import LogoHeader from '@components/LogoHeader';
import CustomButton from '@components/CustomButton';
import DatePicker from 'react-native-date-picker';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import If from '@components/If';
import CustomModal from '@components/CustomModal';
import { heightPixel, screen } from '@utils/deviceUtils';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { clearProductData, fetchProduct } from './Redux/sliceLeadProductList';
import { rootState } from '@services/redux/rootState';
import { clearVariantData, fetchVariant } from './Redux/sliceLeadVariantList';
import {
  clearSubVariantData,
  fetchSubVariant,
} from './Redux/sliceLeadSubVariantList';
import CustomInputField from '@components/CustomInputField';
import {
  clearBusinessLocationData,
  fetchBusinessLocation,
} from '@screens/RpOnboarding/ScreenBusinessLocation/Redux/sliceRpBusinessLocation';
import { clearCreateLead, createLead } from './Redux/sliceCreateLead';
import { Loader } from '@components/Loader';
import { useIsFocused } from '@react-navigation/native';
import RadioGroup, { RadioButtonProps } from 'react-native-radio-buttons-group';
import { RadioBtnData, CreateLeadPayload } from './Constants/constants';
import { Dropdown } from 'react-native-element-dropdown';
import { errorLog } from '@utils/LogUtils';
import Checkbox from '@components/Checkbox';
import { Images } from '@assets/Images';
import { clearRMNameData, fetchRMName } from './Redux/sliceLeadRMNameList';
import {
  clearBranchData,
  fetchBranch,
  fetchUserData,
} from './Redux/sliceLeadBranchList';
import Toast from 'react-native-toast-message';
import { setLeadForm } from './Redux/sliceLeadForm';
import { setLeadDraft, clearLeadDraft } from './Redux/sliceLeadDraft';
import PreApproveOfferModal from './PreApproveOfferModal';


const propertyIdentifiedData = [
  { label: 'Yes', value: 'true' },
  { label: 'No', value: 'false' },
];

const ScreenNewLead = ({ navigation }) => {
  const [propertyValue, setPropertyValue] = useState<string | null>('');
  const [errorProperty, setErrorProperty] = useState<boolean>(false);

  const [productValue, setProductValue] = useState<string | null>(null);
  const [errorProduct, setErrorProduct] = useState<boolean>(false);

  const [variantValue, setVariantValue] = useState<string | null>(null);
  const [errorVariant, setErrorVariant] = useState<boolean>(false);

  const [branchValue, setBranchValue] = useState<string | null>(null);
  const [branchValueLabel, setBranchValueLabel] = useState<string>('');
  const [errorBranch, setErrorBranch] = useState<boolean>(false);

  const [rmNameValue, setRmNameValue] = useState<string | null>(null);
  const [rmNameValueLabel, setRmNameValueLabel] = useState<string>('');
  const [errorRmName, setErrorRmName] = useState<boolean>(false);

  const [subVariantValue, setSubVariantValue] = useState<string | null>(null);
  const [errorSubVariant, setErrorSubVariant] = useState<boolean>(false);

  const [pinCode, setPinCode] = useState<string>('');
  const [pinCodeError, setPinCodeError] = useState<boolean>(false);

  const [city, setCity] = useState<string>('');
  const [errorCity, setErrorCity] = useState<boolean>(false);

  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); // For the second modal
  const [modalText, setModalText] = useState<string>(''); // Dynamic modal text
  const [primaryButtonTitle, setPrimaryButtonTitle] = useState<string>(''); // Primary button title
  const [secondaryButtonTitle, setSecondaryButtonTitle] = useState<string>(''); // Secondary button title
  const [onPrimaryAction, setOnPrimaryAction] = useState<() => void>(() => { }); // Primary button action
  const [onSecondaryAction, setOnSecondaryAction] = useState<() => void>(() => { }); // Secondary button action

  const [showPreApprovedModal, setShowPreApprovedModal] = useState(false);

  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();

  const {
    control,
    handleSubmit,
    setValue: setFormValue,
    reset,
    clearErrors,
    getValues,
  } = useForm();

  const [defaultDate, setDefaultDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [isShowDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [checkSelected, setCheckSelected] = useState<boolean>(false);
  const [errorCheckSelected, setErrorCheckSelected] = useState<boolean>(false);
  const [dateError, setDateError] = useState<boolean>(false);
  const isFocused = useIsFocused();

  const radioButtons: RadioButtonProps[] = useMemo(() => RadioBtnData, []);
  const [selectedRadioId, setSelectedRadioId] = useState<string>('1');
  const [createLeadPayload, setCreateLeadPayload] = useState<CreateLeadPayload | null>(null);
  const [isDIY, setIsDIY] = useState(false);
  const diyRef = useRef(isDIY);
  useEffect(() => { diyRef.current = isDIY; }, [isDIY]);



  const { leadProductData } = useSelector(
    (state: rootState) => state.reducerLeadProduct,
  );
  const { leadBranchData, userData } = useSelector(
    (state: rootState) => state.reducerLeadBranch,
  );

  const { leadRMNameData } = useSelector(
    (state: rootState) => state.reducerLeadRMName,
  );
  const { variantData } = useSelector((state: rootState) => state.reducerVariant);
  const { subVariantData } = useSelector(
    (state: rootState) => state.reducerSubVariant,
  );
  const { locationValue, isLoading: isCityLoading } = useSelector(
    (state: rootState) => state.reducerRpBusinessLocation,
  );
  const { isLoadingCreateLead, createLeadData } = useSelector(
    (state: rootState) => state.reducerCreateLead,
  );
  // const {dataGetGetUserInfo} = useSelector(
  //   (state: rootState) => state.reducerLoadingScreen,
  // );

  const { dataGetDashboard } = useSelector(
    (state: rootState) => state.reducerGetLeadCount,
  );

  const draft = useSelector((state: rootState) => state.reducerLeadDraft.data);


  const dispatch = useDispatch();

  useEffect(() => {
    if (pinCode.length === 6 && /^[0-9]*$/.test(pinCode)) {
      dispatch(fetchBusinessLocation(Number(pinCode)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinCode]);

  useEffect(() => {
    if (pinCode.length < 6) {
      dispatch(clearBusinessLocationData());
    }
    if (pinCode.length === 6) {
      Keyboard.dismiss();
      setCity?.(locationValue?.data?.resData?.branchCity || '');
    } else {
      setCity('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationValue, pinCode]);

  useEffect(() => {
    if (isFocused) {
      dispatch(
        fetchUserData({ email: dataGetDashboard?.data?.user_data?.email || '' }),
      );
      dispatch(fetchProduct());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);
  useEffect(() => {
    if (isFocused && userData?.data?.user?.userLoginID) {
      dispatch(
        fetchBranch({
          rp_code: userData?.data?.user?.userLoginID.toString() || '',
        }),
      );
      dispatch(fetchProduct());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused, userData]);

  useEffect(() => {
    if (productValue) {
      dispatch(fetchVariant(Number(productValue)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productValue]);

  useEffect(() => {
    if (branchValue) {
      dispatch(
        fetchRMName({
          branch_code: branchValueLabel.toString(),
          rp_code: userData?.data?.user?.userLoginID || '',
          employee_code: ''
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchValue]);

  useEffect(() => {
    if (productValue && variantValue) {
      const subVariantBody = {
        productId: Number(productValue),
        variantId: Number(variantValue),
      };
      dispatch(fetchSubVariant(subVariantBody));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productValue, variantValue]);

  const productData = useMemo(() => {
    if (!leadProductData?.data) {
      return [];
    }
    return (
      leadProductData?.data?.map(item => ({
        label: item.product_name.toUpperCase(),
        value: item.id.toString(),
      })) || []
    );
  }, [leadProductData]);

  // const branchData = useMemo(() => {
  //   if (!leadBranchData?.data?.branch_list?.branches) {
  //     return [];
  //   }
  //   return (
  //     leadBranchData?.data?.branch_list?.branches?.map(item => ({
  //       label: item.branch_name.toUpperCase(), // in api we are sending branch name instead of code
  //       value: item.branch_code.toString(),
  //     })) || []
  //   );
  // }, [leadBranchData]);
  const branchData = useMemo(() => {
    if (!leadBranchData?.data?.branch_list?.branches) {
      return [];
    }
    return (
      leadBranchData?.data?.branch_list?.branches
        .map(item => ({
          label: item.branch_name.toUpperCase(), // in API, we are sending branch name instead of code
          value: item.branch_code.toString(),
        }))
        .sort((a, b) => a.label.localeCompare(b.label)) || []
    );
  }, [leadBranchData]);



  // const rmName = useMemo(() => {
  //   if (!leadRMNameData?.data) {
  //     return [];
  //   }
  //   return (
  //     leadRMNameData?.data?.map(item => ({
  //       label: item.name.toUpperCase(),
  //       value: item.abhfl_emp_id.toString(),
  //     })) || []
  //   );
  // }, [leadRMNameData]);

  const rmName = useMemo(() => {
    if (!leadRMNameData?.data || !Array.isArray(leadRMNameData.data)) {
      return [];
    }
    return leadRMNameData.data
      .map(item => ({
        label: item.name?.toUpperCase() || '',
        value: item.abhfl_emp_id?.toString() || '',
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [leadRMNameData]);



  const variant_Data = useMemo(() => {
    if (!variantData?.data) {
      return [];
    }
    return (
      variantData?.data?.map(item => ({
        label: item.varient_name.toUpperCase(),
        value: item.id.toString(),
      })) || []
    );
  }, [variantData]);

  const sub_variant_Data = useMemo(() => {
    if (!subVariantData?.data) {
      return [];
    }
    return (
      subVariantData?.data?.map(item => ({
        label: item.sub_varient_name.toUpperCase(),
        value: item.id.toString(),
      })) || []
    );
  }, [subVariantData]);

  const handleDateTimeSelected = (dateTime: Date) => {
    setSelectedDate(dateTime);
  };

  useEffect(() => {
    if (propertyValue) {
      setErrorProperty(false);
    }
    if (productValue) {
      setErrorProduct(false);
    }
    if (branchValue) {
      setErrorBranch(false);
    }
    if (rmNameValue) {
      setErrorRmName(false);
    }
    if (variantValue) {
      setErrorVariant(false);
    }
    if (subVariantValue) {
      setErrorSubVariant(false);
    }
    if (city) {
      setErrorCity(false);
    }
    if (pinCode.length === 6 && /^[0-9]*$/.test(pinCode)) {
      setPinCodeError(false);
    }
    if (selectedDate) {
      setDateError(false);
    }
    // if (checkSelected) {
    //   setErrorCheckSelected(false);
    // }
  }, [
    branchValue,
    rmNameValue,
    propertyValue,
    productValue,
    variantValue,
    subVariantValue,
    pinCode,
    city,
    selectedDate,
    isFocused,
    // checkSelected,
  ]);

  const onError = error => {
    errorLog(error);
    if (!propertyValue) {
      setErrorProperty(true);
    }
    if (!productValue) {
      setErrorProduct(true);
    }
    if (!branchValue) {
      setErrorBranch(true);
    }
    if (!rmNameValue) {
      setErrorRmName(true);
    }
    if (!variantValue) {
      setErrorVariant(true);
    }
    if (!subVariantValue) {
      setErrorSubVariant(true);
    }
    if (!city) {
      setErrorCity(true);
    }
    if (!pinCode || pinCode.length < 6 || !/^[0-9]*$/.test(pinCode)) {
      setPinCodeError(true);
    }
    if (!selectedDate) {
      setDateError(true);
    }
    // if (!checkSelected) {
    //   setErrorCheckSelected(true);
    // }
  };

  const onSave = data => {
    if (!productValue) {
      setErrorProduct(true);
    } else if (!variantValue) {
      setErrorVariant(true);
    } else if (!subVariantValue) {
      setErrorSubVariant(true);
    } else if (!pinCode || pinCode.length < 6 || !/^[0-9]*$/.test(pinCode)) {
      setPinCodeError(true);
    } else if (!city) {
      setErrorCity(true);
    } else if (!selectedDate) {
      setDateError(true);
    } else if (!propertyValue) {
      setErrorProperty(true);
    } else if (!branchValue) {
      setErrorBranch(true);
    } else if (!rmNameValue) {
      setErrorRmName(true);
    }
    // else if (!checkSelected) {
    //   setErrorCheckSelected(true);
    // }
    else {
      // Create lead request object
      const payload: CreateLeadPayload = {
        first_name: data.f_name,
        last_name: data.l_name,
        mobile_no: data.mobile_no,
        email: data.email,
        product: Number(productValue),
        varient: Number(variantValue),
        sub_varient: Number(subVariantValue),
        pincode: Number(pinCode),
        city: city,
        disbursement_date: selectedDate
          ? moment(selectedDate).format('YYYY-MM-DD')
          : '',
        proprty_identified: !!propertyValue,
        loan_amount: Number(data.req_loan),
        employment_type: radioButtons[Number(selectedRadioId) - 1]?.value ?? 'Salaried',
        branch_code: branchValue.toString(),
        branch_name: branchValueLabel.toString(),
        rm_code: rmNameValue.toString(),
        rm_name: rmNameValueLabel.toString(),
        diy: userData?.data?.user?.userType === 'DSA' ? checkSelected : false,
        source: leadBranchData?.data?.branch_list?.source ?? '',
        sub_source: leadBranchData?.data?.branch_list?.sub_source ?? '',
        partner_code: userData?.data?.user?.partnerCode || '',
        user_login_id: userData?.data?.user?.userLoginID || '',
      };
      // dispatch(createLead(createLeadReq));
      console.log('payload-------->>', payload)
      dispatch(setLeadDraft(payload));
      setCreateLeadPayload(payload);
      setSuccessModal(true);
    }
  };
  const handleCreateLead = () => {
    if (createLeadPayload) {
      dispatch(createLead(createLeadPayload));
      setSuccessModal(false);
    }
  };


  // useEffect(() => {
  //   if (
  //     createLeadData?.responseCode === 201 &&
  //     createLeadData?.statusCode === 200
  //   ) {
  //     setSuccessModal(true);
  //   } else if (
  //     createLeadData?.responseCode !== 201 &&
  //     createLeadData?.statusCode === 200
  //   ) {
  //     Toast.show({
  //       type: 'error',
  //       text1: createLeadData?.message,
  //       position: 'top',
  //       topOffset: heightPixel(70),
  //     });
  //     dispatch(clearCreateLead());
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [createLeadData]);

  useEffect(() => {
    if (
      createLeadData?.responseCode === 201 && // Success response
      createLeadData?.statusCode === 200
    ) {
      // Transition to the second modal
      setShowSuccessModal(true);
    } else if (
      createLeadData?.responseCode !== 201 && // Failure case
      createLeadData?.statusCode === 200
    ) {
      Toast.show({
        type: 'error',
        text1: createLeadData?.message,
        position: 'top',
        topOffset: heightPixel(70),
      });
      dispatch(clearCreateLead());
    }
  }, [createLeadData]);

  useEffect(() => {
    return () => {
      dispatch(clearCreateLead());
      dispatch(clearProductData());
      dispatch(clearVariantData());
      dispatch(clearSubVariantData());
      dispatch(clearBusinessLocationData());
      dispatch(clearBranchData());
      dispatch(clearRMNameData());
      onPressCancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const onPressCancel = () => {
    // reset();
    setFormValue('f_name', '');
    setFormValue('l_name', '');
    setFormValue('mobile_no', '');
    setFormValue('email', '');
    setFormValue('disbursed_date', '');
    setFormValue('req_loan', '');
    setFormValue('email', '');
    setSelectedDate(undefined);
    setPropertyValue('');
    setProductValue('');
    setBranchValue('');
    setRmNameValue('');
    setVariantValue('');
    setSubVariantValue('');
    setSelectedDate(undefined);
    setPinCode('');
    clearErrors();
    reset({
      ...getValues(),
    });

    setErrorProperty(false);
    setErrorProduct(false);
    setErrorRmName(false);
    setErrorBranch(false);
    setErrorVariant(false);
    setErrorSubVariant(false);
    setErrorCity(false);
    setPinCodeError(false);
    setDateError(false);
    setErrorCheckSelected(false);
  };

  if (isLoadingCreateLead) {
    return <Loader show={isLoadingCreateLead} />;
  }

  // const handleFirstModalYes = () => {
  //   if (diy) {
  //     setSuccessModal(false);
  //     setShowPreApprovedModal(true);
  //   } else {
  //     handleCreateLead();
  //   }
  // };
  const handleFirstModalYes = () => {
    setSuccessModal(false);
    if (draft?.diy) {
      setShowPreApprovedModal(true);
    } else {
      handleCreateLead();
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <LogoHeader
        title={t('newLeadForm.heading')}
        navigation={navigation}
        canGoBack={true}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ScrollView
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollView}>
          <FormInputField
            control={control}
            title={
              <Text>
                <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.f_name')}
              </Text>
            }
            keyValue="f_name"
            placeholder="Enter first name"
            maxLength={255}
            rules={{
              required: 'Please enter First Name',
              pattern: {
                value: /^[A-Za-z]+[A-Za-z ]*$/,
                message: 'Enter Valid First Name',
              },
            }}
            autoCapitalize="words"
          />
          <FormInputField
            control={control}
            title={
              <Text>
                <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.l_name')}
              </Text>
            }
            keyValue="l_name"
            placeholder="Enter last name"
            maxLength={255}
            rules={{
              required: 'Please enter Last Name',
              pattern: {
                value: /^[A-Za-z]+[A-Za-z ]*$/,
                message: 'Enter Valid Last Name',
              },
            }}
            autoCapitalize="words"
          />
          <FormInputField
            control={control}
            title={t('newLeadForm.mobile')}
            keyValue="mobile_no"
            type="mob"
            placeholder={'Enter mobile number'}
            keyboardType="number-pad"
            maxLength={10}
            rules={{
              required: 'Please enter mobile number',
              pattern: {
                value: /^[6789]\d{9}$/,
                message: 'Enter Valid Mobile Number',
              },
            }}
          />
          <FormInputField
            control={control}
            title={
              <Text>
                <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.email')}
              </Text>
            }
            keyValue="email"
            placeholder={'Enter email ID'}
            maxLength={100}
            // onFocus={() => setErrorEmail(false)}
            rules={{
              required: 'Please enter email',
              pattern: {
                value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: 'Please enter a valid email address',
              },
            }}
          />

          <View style={styles.pickerWrapper1}>
            <Text style={styles.inputHeader}>  <Text style={{ color: 'red' }}>* </Text>{t('newLeadForm.product')}</Text>
            <Dropdown
              style={styles.dropDownContainer}
              placeholderStyle={styles.dropDownPlaceHolderText}
              itemContainerStyle={styles.dropDownItemContainer}
              itemTextStyle={styles.dropDownItemText}
              maxHeight={200}
              selectedTextStyle={styles.dropDownSelectedText}
              data={productData}
              labelField="label"
              valueField="value"
              placeholder="Select Product"
              value={productValue}
              onChange={item => {
                setProductValue(item.value);
              }}
            />
            <If condition={!!errorProduct}>
              <Text style={styles.errorText}>{'Please select Product'}</Text>
            </If>
          </View>

          <If condition={!!productValue}>
            <View style={styles.pickerWrapper2}>
              <Text style={styles.inputHeader}>  <Text style={{ color: 'red' }}>* </Text>{t('newLeadForm.variant')}</Text>
              <Dropdown
                style={styles.dropDownContainer}
                placeholderStyle={styles.dropDownPlaceHolderText}
                itemContainerStyle={styles.dropDownItemContainer}
                itemTextStyle={styles.dropDownItemText}
                maxHeight={200}
                selectedTextStyle={styles.dropDownSelectedText}
                data={variant_Data}
                labelField="label"
                valueField="value"
                placeholder="Select Variant"
                value={variantValue}
                onChange={item => {
                  setVariantValue(item.value);
                }}
              />
              <If condition={!!errorVariant}>
                <Text style={styles.errorText}>{'Please select Variant'}</Text>
              </If>
            </View>
          </If>

          <If condition={!!variantValue}>
            <View style={styles.pickerWrapper3}>
              <Text style={styles.inputHeader}> <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.subVariant')}
              </Text>
              <Dropdown
                style={styles.dropDownContainer}
                placeholderStyle={styles.dropDownPlaceHolderText}
                itemContainerStyle={styles.dropDownItemContainer}
                itemTextStyle={styles.dropDownItemText}
                maxHeight={200}
                selectedTextStyle={styles.dropDownSelectedText}
                data={sub_variant_Data}
                labelField="label"
                valueField="value"
                placeholder="Select SubVariant"
                value={subVariantValue}
                onChange={item => {
                  setSubVariantValue(item.value);
                }}
              />
              <If condition={!!errorSubVariant}>
                <Text style={styles.errorText}>
                  {'Please select Sub Variant'}
                </Text>
              </If>
            </View>
          </If>

          <View>
            <CustomInputField
              inputHeader={
                <Text>
                  <Text style={{ color: 'red' }}>* </Text>
                  {t('newLeadForm.pinCode')}
                </Text>
              }
              placeHolder={'Enter Pincode'}
              value={pinCode}
              setValue={setPinCode}
              keyboardType={'number-pad'}
              maxLength={6}
              customInputWrapperStyle={styles.br4}
              isLoading={isCityLoading}
            />
            {pinCodeError && pinCode.length === 0 ? (
              <Text style={styles.errorText}>{'Please enter pincode'}</Text>
            ) : null}
            {pinCodeError && pinCode.length <= 6 && pinCode.length > 0 ? (
              <Text style={styles.errorText}>
                {'Please enter 6 digits valid pincode'}
              </Text>
            ) : null}
            {locationValue?.data.resData.error ? (
              <Text style={styles.errorText}>
                {locationValue?.data.resData.error}
              </Text>
            ) : null}
            <CustomInputField
              editable={false}
              inputHeader={
                <Text>
                  <Text style={{ color: 'red' }}>* </Text>
                  {t('newLeadForm.city')}
                </Text>
              }
              placeHolder={'City'}
              value={city}
              setValue={setCity}
              customInputWrapperStyle={styles.br4}
            />
            {errorCity ? (
              <Text style={styles.errorText}>{'Please enter pincode'}</Text>
            ) : null}
          </View>

          <FormInputField
            control={control}
            title={
              <Text>
                <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.reqLoan')}
              </Text>
            }
            keyValue="req_loan"
            placeholder={t('newLeadForm.reqLoanPlace')}
            maxLength={9}
            rules={{
              required: 'Please enter required loan amount',
              min: {
                value: 500000,
                message: 'Minimum loan amount is 500000',
              },
              max: {
                value: 500000000,
                message: 'Maximum loan amount is 500000000',
              },
              pattern: {
                value: /^[0-9]*$/,
                message: 'Enter Valid Loan Amount',
              },
            }}
            keyboardType="number-pad"
          />
          <View style={styles.mt20}>
            <Text style={styles.inputHeader}>{t('newLeadForm.empType')}</Text>
            <RadioGroup
              radioButtons={radioButtons}
              onPress={setSelectedRadioId}
              selectedId={selectedRadioId}
              layout="row"
              labelStyle={[styles.inputHeader, styles.radioLabel]}
              containerStyle={styles.mt10}
            />
          </View>
          <FormInputField
            onClick={() => {
              setDateError(false);
              setDefaultDate(new Date());
              setShowDatePicker(true);
            }}
            valueText={
              selectedDate ? moment(selectedDate).format('DD MMM YYYY') : ''
            }
            clickable={true}
            control={control}
            title={
              <Text>
                <Text style={{ color: 'red' }}>* </Text>
                {t('newLeadForm.disbursedDate')}
              </Text>
            }
            keyValue="disbursed_date"
            placeholder={'Disbursement Date'}
          />
          <If condition={!!dateError}>
            <Text style={styles.errorText}>
              {'Please select Expected Disbursement Date'}
            </Text>
          </If>
          <View style={styles.pickerWrapper4}>
            <Text style={styles.inputHeader}> <Text style={{ color: 'red' }}>* </Text>{t('newLeadForm.property')}</Text>
            <Dropdown
              style={styles.dropDownContainer}
              placeholderStyle={styles.dropDownPlaceHolderText}
              itemContainerStyle={styles.dropDownItemContainer}
              itemTextStyle={styles.dropDownItemText}
              maxHeight={200}
              selectedTextStyle={styles.dropDownSelectedText}
              data={propertyIdentifiedData}
              labelField="label"
              valueField="value"
              placeholder={t('newLeadForm.propertyPlace')}
              value={propertyValue}
              onChange={item => {
                setPropertyValue(item.value);
              }}
            />
            <If condition={!!errorProperty}>
              <Text style={styles.errorText}>
                {'Please select Property Identified'}
              </Text>
            </If>
          </View>

          <View style={styles.pickerWrapper1}>
            <Text style={styles.inputHeader}> <Text style={{ color: 'red' }}>* </Text>{t('newLeadForm.Branch')}</Text>
            <Dropdown
              dropdownPosition="auto"
              search
              searchPlaceholder="Search ..."
              inputSearchStyle={styles.dropDownSearch}
              style={styles.dropDownContainer}
              placeholderStyle={styles.dropDownPlaceHolderText}
              itemContainerStyle={styles.dropDownItemContainer}
              itemTextStyle={styles.dropDownItemText}
              maxHeight={200}
              selectedTextStyle={styles.dropDownSelectedText}
              data={branchData}
              labelField="label"
              valueField="value"
              placeholder="Select Branch"
              value={branchValue}
              onChange={item => {
                setBranchValue(item.value);
                setBranchValueLabel(item.label);
              }}
            />
            <If condition={!!errorBranch}>
              <Text style={styles.errorText}>{'Please select Branch'}</Text>
            </If>
          </View>

          <If condition={!!branchValue}>
            <View style={styles.pickerWrapper2}>
              <Text style={styles.inputHeader}> <Text style={{ color: 'red' }}>* </Text>{t('newLeadForm.RMName')}</Text>
              <Dropdown
                dropdownPosition="auto"
                search
                searchPlaceholder="Search ..."
                inputSearchStyle={styles.dropDownSearch}
                style={styles.dropDownContainer}
                placeholderStyle={styles.dropDownPlaceHolderText}
                itemContainerStyle={styles.dropDownItemContainer}
                itemTextStyle={styles.dropDownItemText}
                maxHeight={200}
                selectedTextStyle={styles.dropDownSelectedText}
                data={rmName}
                labelField="label"
                valueField="value"
                placeholder="Select RM Name"
                value={rmNameValue}
                onChange={item => {
                  setRmNameValue(item.value);
                  setRmNameValueLabel(item.label);
                }}
              />
              <If condition={!!errorRmName}>
                <Text style={styles.errorText}>{'Please select RM Name'}</Text>
              </If>
            </View>
          </If>

          <If condition={userData?.data?.user?.userType === 'DSA'}>
            {/* <Checkbox
              title={'DIY'}
              isSelected={checkSelected}
              setSelected={setCheckSelected}
              containerStyle={styles.checkBoxStyle}
              titleStyle={styles.text6}
              checkedBox={Images.greenChecked}
              uncheckedBox={Images.greenUnchecked}
            // disabled={true}
            /> */}
            <Checkbox
              title={'DIY'}
              isSelected={checkSelected}



              setSelected={(val) => {
                setCheckSelected(val);

              }}
              containerStyle={styles.checkBoxStyle}
              titleStyle={styles.text6}
              checkedBox={Images.greenChecked}
              uncheckedBox={Images.greenUnchecked}
            />

            <If condition={!!errorCheckSelected}>
              <Text style={styles.errorText}>
                {'Please select the checkbox'}
              </Text>
            </If>
          </If>

          <View style={styles.btnContainer}>
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('newLeadForm.cancel')}
              buttonColor={colors.primary.buttonPurple}
              buttonWidth="45%"
              handleButtonPress={() => {
                onPressCancel();
                navigation.navigate('Home');
              }}
            />
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('newLeadForm.save')}
              buttonColor={colors.primary.buttonGreenNew}
              buttonWidth="45%"
              handleButtonPress={handleSubmit(onSave, onError)}
            />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
      <CustomModal
        visible={successModal}
        // modalText={t('newLeadForm.modalText')}
        modalText={`You have assigned the lead to "${rmNameValueLabel || 'N/A'}" from "${branchValueLabel || 'N/A'} Branch." Do you want to proceed with Lead Creation?  `}
        modalButtonTitle={t('newLeadForm.no')}
        // onClose={() => {
        //   onPressCancel();
        //   setSuccessModal(false);
        //   setTimeout(() => {
        //     navigation.navigate('ScreenLeadListing');
        //   }, 250);
        // }}
        onClose={() => {
          setSuccessModal(false); // Only close the modal
        }}>

        <View style={styles.modalBtnContainer}>
          <CustomButton
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            title={t('newLeadForm.yes')}
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="85%"
            buttonHeight={screen.h * 0.06}
            // handleButtonPress={() => {
            //   onPressCancel();
            //   setSuccessModal(false);
            // }}
            // handleButtonPress={handleCreateLead}
            //  handleButtonPress={() => setSuccessModal(false)}
            handleButtonPress={handleFirstModalYes}

          />

        </View>
      </CustomModal>
      <CustomModal
        visible={showSuccessModal}
        modalText="Lead Created Successfully"
        modalButtonTitle="Okay"
        onClose={() => {
          setShowSuccessModal(false);
          navigation.navigate('ScreenLeadListing');
        }}
      >
        <View style={styles.modalBtnContainer}>
          <CustomButton
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            title="Create New Lead"
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="85%"
            buttonHeight={screen.h * 0.06}
            handleButtonPress={() => {
              setShowSuccessModal(false);
              navigation.navigate('ScreenNewLead');
            }}
          />
        </View>
      </CustomModal>

      {/* <CustomModal
        visible={showPreApprovedModal}
        noImage={true}
        modalText="Want to check Pre-Approved / Pre-Qualified Offer"
        // modalButtonTitle="" // Hide the default button, we'll use children
        onClose={() => setShowPreApprovedModal(false)}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '90%', marginTop: 16 }}>
          <CustomButton
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            title="No"
            buttonColor={colors.primary.buttonPurple}
            buttonWidth="45%"
            handleButtonPress={() => {
              setShowPreApprovedModal(false);
              // Handle No action here (if any)
            }}
          />
          <CustomButton
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            title="Yes"
            buttonColor={colors.primary.buttonGreenNew}
            buttonWidth="45%"
            handleButtonPress={() => {
              setShowPreApprovedModal(false);
              const current = getValues();
              dispatch(setLeadForm({
                mobile: current.mobile_no,
                email: current.email,
                firstName: current.f_name,
                lastName: current.l_name,
              }));
              navigation.navigate('IdentityVerificationScreen');
            }}
          />

        </View>
      </CustomModal> */}
      <PreApproveOfferModal
        visible={showPreApprovedModal}
        onCancel={() => setShowPreApprovedModal(false)}
        onNo={() => {
          setShowPreApprovedModal(false);
          // handle NO flow
        }}
        onYes={() => {
          setShowPreApprovedModal(false);
          const current = getValues();
              dispatch(setLeadForm({
                mobile: current.mobile_no,
                email: current.email,
                firstName: current.f_name,
                lastName: current.l_name,
              }));
              navigation.navigate('IdentityVerificationScreen');
          // handle YES flow (navigate / dispatch / etc.)
        }}
      />

      <DatePicker
        modal
        mode="date"
        theme="light"
        open={isShowDatePicker}
        date={defaultDate}
        minimumDate={defaultDate}
        onConfirm={date => {
          setShowDatePicker(false);
          handleDateTimeSelected(date);
        }}
        onCancel={() => {
          setShowDatePicker(false);
        }}
      />
    </SafeAreaView>
  );
};

export default ScreenNewLead;

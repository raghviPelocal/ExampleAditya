import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ActivityIndicator, TouchableOpacity
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { screen } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
import { useLocale } from '@hooks/global/useLocale';
import ComponentPanCard from './Components/ComponentPanCard';
import ComponentSalutation from './Components/ComponentSalutation';
import CustomModal from '@components/CustomModal';
import If from '@components/If';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import { maskString } from '@utils/StringUtils';
import { clearRpPanDetails } from '../ScreenPanDetails/Redux/sliceRpPanDetails';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {ToastError} from '@utils/ToastUtil';


const TAG = 'ScreenPanConfirmation';

const ScreenPanConfirmation = ({ navigation, route }) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const panNumber = route?.params?.panNumber || '';
  // const firstName = route?.params?.firstName || '';
  //const lastName = route?.params?.lastName || '';
  const { translate: t } = useLocale();
  const { isLoadingRpPanDetails, panDetails } = useSelector(
    (state: rootState) => state.reducerRpPanDetails,
  );
  const dispatch = useDispatch();
  useEffect(() => {
    return () => {
      dispatch(clearRpPanDetails());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onCalculateAge = (dob: string): number | string => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();
    
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age -= 1;
    }
    if (age < 20) {
      return 'You don\'t meet the eligibility criteria.';
    }
    return age;
  };

  const handleYesButtonPress = () => {
    const ageResult = onCalculateAge(panDetails?.data?.result?.dob ?? '');
    
    if (typeof ageResult === 'string') {
      // Show error message if the user is under 20
      ToastError(ageResult);
      return;
    }
    // Open modal if age is valid
    setModalVisible(true);
  };
  
  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.scrollContainer}>
          {isLoadingRpPanDetails ? (
            <ActivityIndicator
              size={'large'}
              color={colors.primary.pinkRed}
              style={styles.loaderStyle}
            />
          ) : (
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              <View style={styles.headerContainer}>
                <Text style={styles.text1}>{t('panDetails.heading')}</Text>
                <Text style={styles.text2}>{t('panDetails.subHeading')}</Text>
              </View>
              <View style={styles.flex}>
                <View style={styles.numberContainer}>
                  <CustomInputField
                    inputHeader={t('panDetails.panEnter')}
                    placeHolder={t('panDetails.panEnter')}
                    value={maskString(panNumber)}
                    editable={false}
                  />
                  <View style={styles.salutationContainer}>
                    <ComponentSalutation
                      gender={panDetails?.data?.result?.gender ?? 'male'}
                    />
                  </View>
                  <ComponentPanCard
                    panNumber={maskString(panNumber)}
                    dob={panDetails?.data?.result?.dob ?? ''}
                    name={`${panDetails?.data?.result?.firstName ?? ''} ${panDetails?.data?.result?.lastName ?? ''
                      }`}
                    fatherName={panDetails?.data?.result?.fatherName ?? ''} // Father Name Discussion Pending
                  />
                </View>
              </View>
            </ScrollView>
          )}
        </View>
        <If condition={!isLoadingRpPanDetails}>
          <View style={styles.footerContainer}>
            <View style={styles.btnContainer}>
              <View style={styles.buttonMarginBottom}>
                <CustomButton
                  title={t('panDetails.yesText')}
                  buttonWidth={screen.w * 0.85}
                  type={CUSTOM_BUTTON_TYPES.DEFAULT}
                  buttonColor={colors.primary.buttonGreenNew}
                  // handleButtonPress={() => setModalVisible(true)}
                  handleButtonPress={handleYesButtonPress}

                />
              </View>
              <View style={styles.btnContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
                  <Text style={styles.goBackText}>Go Back</Text>
                </TouchableOpacity>
              </View>
              <CustomButton
                title={t('panDetails.noText')}
                buttonWidth={screen.w * 0.85}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.white}
                customButtonTextStyle={styles.noBtnText}
                handleButtonPress={() => navigation.goBack()}
              />
            </View>
          </View>
        </If>
        <CustomModal
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
            setTimeout(() => {
              navigation.navigate('ScreenRpAadharDetails');
            }, 250);
          }}
          modalText={t('panDetails.panVerified')}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenPanConfirmation;

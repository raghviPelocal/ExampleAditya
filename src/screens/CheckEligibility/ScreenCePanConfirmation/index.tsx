import {View, SafeAreaView, ScrollView, ActivityIndicator} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {heightPixel, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import CustomInputField from '@components/CustomInputField';
import {useLocale} from '@hooks/global/useLocale';
import CustomModal from '@components/CustomModal';
import If from '@components/If';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import Toast from 'react-native-toast-message';
import {maskString} from '@utils/StringUtils';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import ComponentPanCard from '@screens/RpOnboarding/ScreenPanConfirmation/Components/ComponentPanCard';
import ComponentSalutation from '@screens/RpOnboarding/ScreenPanConfirmation/Components/ComponentSalutation';
import LogoHeader from '@components/LogoHeader';
import {fetchCePanDetails} from './Redux/sliceCePanDetails';

const TAG = 'ScreenPanConfirmation';

const ScreenCePanConfirmation = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const panNumber = route?.params?.panNumber || '';
  const firstName = route?.params?.firstName || '';
  //const lastName = route?.params?.lastName || '';
  const {translate: t} = useLocale();
  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {isLoadingCePanDetails, panDetails, panDetailsError} = useSelector(
    (state: rootState) => state.reducerCePanDetails,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      fetchCePanDetails({
        firstName: firstName,
        panNumber: panNumber,
        leadId: ceLeadDataId,
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (panDetailsError) {
      //show error in toast
      Toast.show({
        type: 'error',
        text1: panDetailsError,
        position: 'top',
        topOffset: heightPixel(70),
      });
    }
  }, [panDetailsError]);

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('checkEligibility.panScreen.header')}
          navigation={navigation}
          canGoBack={true}
        />
        <View style={styles.scrollContainer}>
          {isLoadingCePanDetails ? (
            <ActivityIndicator
              size={'large'}
              color={colors.primary.pinkRed}
              style={styles.loaderStyle}
            />
          ) : (
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              {/* <View style={styles.headerContainer}>
                <Text style={styles.text1}>{t('panDetails.heading')}</Text>
                <Text style={styles.text2}>{t('panDetails.subHeading')}</Text>
              </View> */}
              <View style={styles.flex}>
                <View style={styles.numberContainer}>
                  <CustomInputField
                    inputHeader={'PAN Number'}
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
                    name={`${panDetails?.data?.result?.firstName ?? ''} ${
                      panDetails?.data?.result?.lastName ?? ''
                    }`}
                    fatherName={''} // Father Name Discussion Pending
                  />
                </View>
              </View>
            </ScrollView>
          )}
        </View>
        <If condition={!isLoadingCePanDetails}>
          <View style={styles.footerContainer}>
            <View style={styles.btnContainer}>
              <CustomButton
                title={t('panDetails.yesText')}
                buttonWidth={screen.w * 0.85}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.buttonGreenNew}
                handleButtonPress={() => setModalVisible(true)}
              />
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
              navigation.navigate('ScreenPinCode');
            }, 250);
          }}
          modalText={t('panDetails.panVerified')}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenCePanConfirmation;

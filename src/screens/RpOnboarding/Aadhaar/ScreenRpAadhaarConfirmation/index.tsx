import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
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
import ComponentAadhaarCard from './Components/ComponentAadhaarCard';
import CustomModal from '@components/CustomModal';
import { VerifyAadharOtpData } from '../ScreenRpAadharDetails/Constants/constants';
import { ToastError } from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';

const ScreenRpAadhaarConfirmation = ({ navigation, route }) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  //const closeScreen = route?.params?.closeScreen;
  const data: VerifyAadharOtpData = route?.params?.data;
  const { translate: t } = useLocale();

  useEffect(() => {
    if (data?.statusCode === 110) {
      ToastError("Pan Name and Aadhar Name doesn't match");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.text1}>{t('aadharDetails.heading')}</Text>
        <Text style={styles.text2}>{t('aadharDetails.subHeading')}</Text>
      </View>
      <View style={styles.flex}>
        <View style={styles.numberContainer}>
          <CustomInputField
            inputHeader={t('aadharDetails.heading1')}
            placeHolder={t('aadharDetails.heading1')}
            value={data?.aadhaarNumber}
            editable={false}
          />
        </View>
        <View style={styles.aadhaarContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <ComponentAadhaarCard
              name={data?.name}
              dob={data?.dob}
              gender={data?.gender}
              address={data?.address}
              aadhaarNo={data?.aadhaarNumber}
            />
          </ScrollView>
        </View>
      </View>
      
      <View style={styles.footerContainer}>
        
        <View style={styles.btnContainer}>
          <CustomButton
            title={t('aadharDetails.yesText')}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            // isLoading={isLoadingSendAadharConfirmation}
            disabled={data?.statusCode === 110}
            handleButtonPress={() => {
              setModalVisible(true);
            }}
          />
           <View style={styles.btnContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
              <Text style={styles.goBackText}>Go Back</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => {
              navigation.goBack();
              //closeScreen?.();
            }}>
            <Text style={styles.buttonTextStyle}>
              {t('aadharDetails.noText')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <CustomModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setTimeout(() => {
            navigation.navigate('ScreenCreditScore');
          }, 250);
        }}
        modalText={t('aadharDetails.aadharVerified')}
      />
    </SafeAreaView>
  );
};

export default ScreenRpAadhaarConfirmation;

import {Text, SafeAreaView, ScrollView} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
// import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {} from 'react-native';
import {Images} from '@assets/Images';
import {Card} from '@rneui/base';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearPaymentStatusData,
  fetchPaymentLink,
  fetchPaymentStatus,
} from '../ScreenSendPaymentLink/Redux/slicepaymentLink';
import {rootState} from '@services/redux/rootState';
import {Loader} from '@components/Loader';
import CustomModal from '@components/CustomModal';
import {useIsFocused} from '@react-navigation/native';
import {Image} from 'react-native';

const TAG = 'ScreenPaymentProcessing';

const ScreenPaymentProcessing = ({navigation}) => {
  const [successModalVisible, setSuccessModalVisible] =
    useState<boolean>(false);
  const [failureModalVisible, setFailureModalVisible] =
    useState<boolean>(false);
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  //   const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );

  const {isLoadingPaymentStatus, paymentLinkData, paymentStatusData} =
    useSelector((state: rootState) => state.reducerPaymentGateway);

  useEffect(() => {
    dispatch(fetchPaymentStatus(paymentLinkData?.data.pl_order_id || ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    return () => {
      dispatch(clearPaymentStatusData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  useEffect(() => {
    if (paymentStatusData?.data?.txn_status === 'SUCCESS') {
      setSuccessModalVisible(true);
    }
    if (paymentStatusData?.data?.txn_status === 'FAILURE') {
      setFailureModalVisible(true);
    }
  }, [paymentStatusData]);

  if (isLoadingPaymentStatus) {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={'Payment Processing'}
          navigation={navigation}
          canGoBack={true}
        />
        <Loader show={isLoadingPaymentStatus} />
      </SafeAreaView>
    );
  }

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={'Payment Processing'}
          navigation={navigation}
          canGoBack={true}
          rightImage={
            paymentStatusData?.statusCode === 200 ? undefined : Images.status
          }
          customRightImageStyle={{tintColor: colors.primary.black}}
          onPressRightImage={() => {
            dispatch(clearPaymentStatusData());
            dispatch(
              fetchPaymentStatus(paymentLinkData?.data.pl_order_id || ''),
            );
          }}
        />
        <ScrollView showsVerticalScrollIndicator={false}>
          <Card containerStyle={styles.cardStyle}>
            <Image
              source={Images.awaitingPayment}
              resizeMode="contain"
              style={styles.image}
            />
            <Text style={styles.text1}>
              {'Awaiting for Payment Confirmation'}
            </Text>
          </Card>
        </ScrollView>
        <CustomModal
          visible={successModalVisible}
          onClose={() => {
            setSuccessModalVisible(false);
            setTimeout(() => {
              navigation.navigate('ScreenPreSanctionLetter');
            }, 250);
          }}
          modalText={'Payment Successful'}
        />
        <CustomModal
          visible={failureModalVisible}
          image={Images.danger}
          onClose={() => {
            setFailureModalVisible(false);
            dispatch(fetchPaymentLink(ceLeadDataId));
            setTimeout(() => {
              navigation.navigate('ScreenCECollectPayment');
            }, 250);
          }}
          modalText={'Payment Failed'}
          customImageStyle={styles.failedModalImage}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenPaymentProcessing;

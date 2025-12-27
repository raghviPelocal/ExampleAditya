import {
  Text,
  SafeAreaView,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {} from 'react-native';
import {Images} from '@assets/Images';
import {Card} from '@rneui/base';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearPaymentLinkData,
  fetchPaymentLink,
} from '../ScreenSendPaymentLink/Redux/slicepaymentLink';
import {rootState} from '@services/redux/rootState';
import {Loader} from '@components/Loader';
import CookieManager from '@react-native-cookies/cookies';
import {infoLog} from '@utils/LogUtils';

const TAG = 'ScreenCECollectPayment';

export interface webViewCollectPaymentParams {
  lead_id: number;
  order_id: number;
}

const ScreenCECollectPayment = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();

  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {isLoadingPaymentLink, paymentLinkData} = useSelector(
    (state: rootState) => state.reducerPaymentGateway,
  );

  useEffect(() => {
    dispatch(fetchPaymentLink(ceLeadDataId));
    return () => {
      dispatch(clearPaymentLinkData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (paymentLinkData?.data?.bypass_mode) {
      navigation.navigate('ScreenPreSanctionLetter');
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentLinkData]);

  useEffect(() => {
    // called when app is open state.
    const linking = Linking?.addEventListener('url', ({url}) => {
      var regex = /[?&]([^=#]+)=([^&#]*)/g,
        params = {} as webViewCollectPaymentParams,
        match;
      while ((match = regex.exec(url))) {
        params[match[1]] = match[2];
      }

      CookieManager.clearAll().then(res => {
        infoLog('*** CookieManager.clearAll =>' + res);
      });
      const orderId = params.order_id;
      const leadId = params.lead_id;
      navigation.goBack();
      navigation.navigate('ScreenPaymentProcessing', {orderId, leadId});
    });
    return () => {
      linking?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoadingPaymentLink) {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('collectPayment.heading')}
          navigation={navigation}
          canGoBack={true}
        />
        <Loader show={isLoadingPaymentLink} />
      </SafeAreaView>
    );
  }

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('collectPayment.heading')}
          navigation={navigation}
          canGoBack={true}
          rightImage={
            paymentLinkData?.statusCode === 200 ? undefined : Images.status
          }
          customRightImageStyle={{tintColor: colors.primary.black}}
          onPressRightImage={() => dispatch(fetchPaymentLink(ceLeadDataId))}
        />
        <ScrollView showsVerticalScrollIndicator={false}>
          <Card containerStyle={styles.cardStyle}>
            <View>
              {/* Row 1 */}
              <View style={styles.rowStyle}>
                <Text style={styles.text1}>{t('collectPayment.pay')}</Text>
                <Image
                  source={Images.handCash}
                  resizeMode="contain"
                  style={styles.image1}
                />
              </View>
              {/* Row 2 */}
              <View style={styles.rowStyle1}>
                <View style={styles.subContainer}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={Images.externalLink}
                      resizeMode="contain"
                      style={styles.image2}
                    />
                  </View>
                  <View style={styles.textContainer}>
                    <Text style={styles.text2}>
                      {t('collectPayment.sendPay')}
                    </Text>
                    <Text style={styles.text3}>
                      {t('collectPayment.payLink')}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.btnContainer}
                  disabled={!paymentLinkData}
                  onPress={() => {
                    navigation.navigate('ScreenSendPaymentLink', {
                      paymentLink:
                        paymentLinkData?.data?.links?.payment_link_web,
                    });
                  }}>
                  <Text style={styles.text4}>
                    {t('collectPayment.sendText')}
                  </Text>
                </TouchableOpacity>
              </View>
              {/* Row 3 */}
              <View style={styles.rowStyle1}>
                <View style={styles.subContainer}>
                  <View style={styles.imageContainer1}>
                    <Image
                      source={Images.collectPayment}
                      resizeMode="contain"
                      style={styles.image2}
                    />
                  </View>
                  <View style={styles.textContainer}>
                    <Text style={styles.text2}>
                      {t('collectPayment.collect')}
                    </Text>
                    <Text style={styles.text3}>
                      {t('collectPayment.useQr')}
                    </Text>
                  </View>
                </View>
                <View>
                  <Image
                    source={Images.doNotDisturb}
                    resizeMode="contain"
                    style={styles.image3}
                  />
                  <TouchableOpacity
                    style={styles.btnContainer1}
                    disabled={!paymentLinkData}
                    onPress={() => {
                      navigation.navigate('WebViewScreen', {
                        url: paymentLinkData?.data?.links?.payment_link_web,
                        title: 'Payment Gateway',
                      });
                    }}>
                    <Text style={styles.text4}>
                      {t('collectPayment.collectText')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenCECollectPayment;

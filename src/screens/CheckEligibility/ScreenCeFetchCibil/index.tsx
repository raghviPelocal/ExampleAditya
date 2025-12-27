import {
  Text,
  SafeAreaView,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {} from 'react-native';
import {Images} from '@assets/Images';
import If from '@components/If';
// import RNSpeedometer from 'react-native-speedometer';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  // clearCECibilScoreData,
  clearItrDetailsData,
  fetchCECibilScore,
  fetchItrDetails,
} from './Redux/sliceCeFetchCibil';
// import {creditLabels} from './Constants/constants';
import {Card} from '@rneui/base';
import {widthPixel} from '@utils/deviceUtils';
import {useIsFocused} from '@react-navigation/native';
import CustomModal from '@components/CustomModal';
import {getCibilLabel} from '@utils/StringUtils';

const TAG = 'ScreenCeFetchCibil';

const ScreenCeFetchCibil = ({navigation, route}) => {
  const {ceCibilData, itrDetailsData, isLoadingItrDetails, isLoadingCibilData} =
    useSelector((state: rootState) => state.reducerCECibilScore);
  const [itrModalVisible, setItrModalVisible] = useState<boolean>(false);
  const [scoreView, setScoreView] = useState<boolean>(false);
  const [cibilScore, setCibilScore] = useState<number>(-1);
  const [cibilLabel, setCibilLabel] = useState<string>('');
  const [enableBankingCard, setEnableBankingCard] = useState<boolean>(false);
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const tracking_cibilScore = route?.params?.tracking_cibilScore || '';
  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  // const cibilScore =
  //   Number(ceCibilData?.data?.cibil_score) > -1
  //     ? Number(ceCibilData?.data?.cibil_score)
  //     : -1;

  const onPressAnalysis = () => {
    const payLoad = {
      leadId: Number(ceLeadDataId) || 0,
    };
    dispatch(fetchItrDetails(payLoad));
    // navigation.navigate('ScreenCECollectPayment');
  };

  useEffect(() => {
    if (tracking_cibilScore) {
      setScoreView(true);
      setEnableBankingCard(true);
      setCibilScore(
        Number(tracking_cibilScore) > -1 && Number(tracking_cibilScore) <= 900
          ? Number(tracking_cibilScore)
          : -1,
      );
      const label = getCibilLabel(cibilScore);
      setCibilLabel(label);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tracking_cibilScore]);

  useEffect(() => {
    if (itrDetailsData?.statusCode === 200) {
      setItrModalVisible(true);
      // navigation.navigate('ScreenCECollectPayment');
    }
  }, [itrDetailsData]);

  useEffect(() => {
    if (ceCibilData?.statusCode === 200) {
      setEnableBankingCard(true);
      setCibilScore(
        Number(ceCibilData?.data?.cibil_score) > -1 &&
          Number(ceCibilData?.data?.cibil_score) <= 900
          ? Number(ceCibilData?.data?.cibil_score)
          : -1,
      );
      const label = getCibilLabel(cibilScore);
      setCibilLabel(label);
    }
  }, [ceCibilData, cibilScore]);

  useEffect(() => {
    return () => {
      dispatch(clearItrDetailsData());
      // dispatch(clearCECibilScoreData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('fetchCibil.heading')}
          navigation={navigation}
          // canGoBack={true}
        />
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Fetch Credit score container */}
          <If condition={!scoreView}>
            <Card containerStyle={styles.cardStyle}>
              <TouchableOpacity
                // style={styles.cardStyle}
                onPress={() => {
                  setScoreView(true);
                  const payLoad = {
                    leadId: Number(ceLeadDataId) || 0,
                  };
                  dispatch(fetchCECibilScore(payLoad));
                }}>
                <View style={styles.creditContainer}>
                  <View>
                    <Text style={styles.text1}>
                      {t('fetchCibil.fetchText')}
                    </Text>
                  </View>
                  <View>
                    <Image
                      source={Images.creditScore}
                      style={styles.credImage}
                      resizeMode="contain"
                    />
                    <Image
                      source={Images.poweredBy}
                      style={styles.credImage}
                      resizeMode="contain"
                    />
                  </View>
                </View>
                <Text style={styles.text2}>{t('fetchCibil.text1')}</Text>
                <Text style={styles.text2}>{t('fetchCibil.text2')}</Text>
                <Text style={styles.text2}>{t('fetchCibil.text3')}</Text>
              </TouchableOpacity>
            </Card>
          </If>
          {/* Credit score Container */}
          <If condition={scoreView}>
            <If condition={!isLoadingCibilData}>
              <Card containerStyle={styles.cardStyle}>
                <TouchableOpacity disabled={true}>
                  <View style={styles.creditScoreContainer}>
                    {/* <RNSpeedometer
                    value={550}
                    size={250}
                    minValue={-1}
                    maxValue={900}
                    labels={creditLabels}
                    wrapperStyle={styles.mb60}
                    labelNoteStyle={{color: colors.primary.white}}
                  /> */}
                    {/* <If condition={cibilScore === -1 || cibilScore === 0}>
                      <Image
                        source={Images.cibilMeter1}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If> */}
                    <If condition={cibilScore >= -1 && cibilScore <= 200}>
                      <Image
                        source={Images.cibilMeter1}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 201 && cibilScore <= 400}>
                      <Image
                        source={Images.cibilMeter2}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 401 && cibilScore <= 549}>
                      <Image
                        source={Images.cibilMeter3}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 550 && cibilScore <= 580}>
                      <Image
                        source={Images.cibilMeter4}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 581 && cibilScore <= 620}>
                      <Image
                        source={Images.cibilMeter5}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 621 && cibilScore <= 649}>
                      <Image
                        source={Images.cibilMeter5_1}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 650 && cibilScore <= 680}>
                      <Image
                        source={Images.cibilMeter6}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 681 && cibilScore <= 720}>
                      <Image
                        source={Images.cibilMeter7}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 721 && cibilScore <= 749}>
                      <Image
                        source={Images.cibilMeter8}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 750 && cibilScore <= 800}>
                      <Image
                        source={Images.cibilMeter9}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 801 && cibilScore <= 850}>
                      <Image
                        source={Images.cibilMeter10}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>
                    <If condition={cibilScore >= 851 && cibilScore <= 900}>
                      <Image
                        source={Images.cibilMeter11}
                        style={styles.cibilMeterImage}
                        resizeMode="contain"
                      />
                    </If>

                    <Text style={styles.cibilScoreText}>{cibilScore}</Text>
                    <Text style={styles.cibilText}>{cibilLabel}</Text>
                    <Image
                      source={Images.creditScore}
                      style={styles.credImage}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              </Card>
            </If>
            <If condition={isLoadingCibilData}>
              <Card containerStyle={[styles.cardStyle, styles.centerLoader]}>
                <ActivityIndicator
                  size={'small'}
                  color={colors.primary.pinkRed}
                />
              </Card>
            </If>
          </If>

          {/* card 2 */}
          <Card containerStyle={styles.cardStyle}>
            <TouchableOpacity
              disabled={!enableBankingCard}
              onPress={onPressAnalysis}>
              <View style={styles.bankingContainer}>
                <View style={[styles.width50]}>
                  <View style={styles.itrGifContainer}>
                    <Image
                      source={Images.houseIcon}
                      style={styles.houseIcon}
                      resizeMode="contain"
                    />
                    <Image
                      source={Images.itrAnalysis}
                      style={styles.itrGif}
                      resizeMode="contain"
                    />
                    <Image
                      source={Images.houseIcon}
                      style={[styles.houseIcon, {marginLeft: widthPixel(-40)}]}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.text1}>{t('fetchCibil.banking')}</Text>
                </View>
                <View style={styles.safeContainer}>
                  <Text style={styles.text3}>{t('fetchCibil.faster')}</Text>
                  <View style={styles.rowContainer}>
                    <View style={styles.iconContainer}>
                      <Image
                        source={Images.paper}
                        style={styles.icons}
                        resizeMode="contain"
                      />
                      <Text style={styles.text6}>{t('fetchCibil.pText')}</Text>
                    </View>
                    <View style={styles.iconContainer}>
                      <Image
                        source={Images.folder}
                        style={styles.icons}
                        resizeMode="contain"
                      />
                      <Text style={styles.text6}>{t('fetchCibil.fText')}</Text>
                    </View>
                  </View>
                  <View style={styles.rowContainer}>
                    <View style={styles.iconContainer}>
                      <Image
                        source={Images.lock}
                        style={styles.icons}
                        resizeMode="contain"
                      />
                      <Text style={styles.text6}>{t('fetchCibil.lText')}</Text>
                    </View>
                    <View style={styles.iconContainer}>
                      <Image
                        source={Images.key}
                        style={styles.icons}
                        resizeMode="contain"
                      />
                      <Text style={styles.text6}>{t('fetchCibil.kText')}</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.bankingContainer1}>
                <View style={styles.container1}>
                  <Image
                    source={Images.cloud}
                    style={styles.cloudImage}
                    resizeMode="contain"
                  />
                  <Text style={styles.text4}>{t('fetchCibil.cloudText')}</Text>
                </View>
                <View style={styles.container2}>
                  <Image
                    source={Images.rbi}
                    style={styles.rbiImage}
                    resizeMode="contain"
                  />
                  <Text style={styles.text5}>{t('fetchCibil.rbiText')}</Text>
                </View>
              </View>
            </TouchableOpacity>
            <If condition={isLoadingItrDetails}>
              <Card containerStyle={styles.loaderCard} />
              <ActivityIndicator
                size={'small'}
                color={colors.primary.pinkRed}
                style={styles.loaderStyle}
              />
            </If>
          </Card>
        </ScrollView>
        <CustomModal
          noImage
          visible={itrModalVisible}
          onClose={() => {
            setItrModalVisible(false);
            setTimeout(() => {
              navigation.navigate('ScreenCECollectPayment');
            }, 250);
          }}
          modalText={t('fetchCibil.modalText')}
          customTextStyle={styles.mt100}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenCeFetchCibil;

import {
  Text,
  SafeAreaView,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {Images} from '@assets/Images';
import {Card} from '@rneui/base';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '@components/CustomButton';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {heightPixel, screen} from '@utils/deviceUtils';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearPreSanctionLetterData,
  fetchPreSanctionLetter,
} from './Redux/slicePreSanctionLetter';
import {rootState} from '@services/redux/rootState';
import {convertMonthsToYears} from '@utils/ValidationUtil';
import {infoLog} from '@utils/LogUtils';

const TAG = 'ScreenPreSanctionLetter';

const ScreenPreSanctionLetter = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();

  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {isLoading, preSanctionLetterData} = useSelector(
    (state: rootState) => state.reducerPreSanctionLetter,
  );

  const getCibilScore = (val: string) => {
    const score = val || '';
    if (score?.includes('-')) {
      return '0';
    }
    return parseInt(score?.slice(-3), 10) || '';
  };

  const date = preSanctionLetterData?.data?.date || '';
  const loanAmount = preSanctionLetterData?.data?.applied_loan_amount || '';
  const loanEligibility = preSanctionLetterData?.data?.loan_eligibility || '';
  const tenure = convertMonthsToYears(
    preSanctionLetterData?.data?.tenure ?? '',
  );
  const referenceNumber = preSanctionLetterData?.data?.reference_number || '';
  const emi = preSanctionLetterData?.data?.emi || '';
  const interestRate = preSanctionLetterData?.data?.interest_rate || '';
  const creditScore = getCibilScore(
    preSanctionLetterData?.data?.credit_score ?? '',
  );

  useEffect(() => {
    dispatch(fetchPreSanctionLetter(ceLeadDataId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      infoLog(`Check Eligibility ${TAG}: Cleanup Function`);
      dispatch(clearPreSanctionLetterData());
    };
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
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('sanctionLetter.heading')}
          navigation={navigation}
          // canGoBack={true}
          // backIconClickAction={() => navigation.navigate('Home')}
          rightImage={
            preSanctionLetterData?.statusCode === 200
              ? undefined
              : Images.status
          }
          customRightImageStyle={{tintColor: colors.primary.black}}
          onPressRightImage={() =>
            dispatch(fetchPreSanctionLetter(ceLeadDataId))
          }
        />
        {isLoading ? (
          <ActivityIndicator
            size={'large'}
            color={colors.primary.pinkRed}
            style={styles.loader}
          />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Card containerStyle={styles.cardStyle}>
              <Image
                source={Images.burst}
                resizeMode="contain"
                style={styles.burstGif}
              />
              <View style={styles.cardView}>
                <View style={styles.mt20}>
                  {/* <Image
                  source={Images.goldEligible}
                  resizeMode="contain"
                  style={styles.image4}
                /> */}
                  {/* <Image
                    source={Images.textGold}
                    resizeMode="contain"
                    style={styles.image5}
                  /> */}
                </View>
                <View style={styles.letterContainer}>
                  <View style={styles.row1}>
                    <Text style={styles.text1}>
                      {t('sanctionLetter.adityaBirla')}
                    </Text>
                    <Image
                      source={Images.sanctionHeaderLogo}
                      resizeMode="contain"
                      style={styles.image1}
                    />
                  </View>
                  <View style={styles.row2}>
                    <Text style={styles.text2}>
                      {t('sanctionLetter.principle')}
                    </Text>
                    <Text style={styles.text2}>
                      {t('sanctionLetter.sanctionOff')}
                    </Text>
                  </View>
                  <View style={styles.row3}>
                    <Text style={styles.text3}>{`${t(
                      'sanctionLetter.date',
                    )} ${date}`}</Text>
                    <Text style={styles.text3}>{`${t(
                      'sanctionLetter.refNo',
                    )}${referenceNumber}`}</Text>
                  </View>

                  <LinearGradient
                    style={styles.gradientContainer}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#575859', '#000000']}>
                    <View style={styles.row4}>
                      <View style={styles.subContainer}>
                        <Text
                          style={[
                            styles.text4,
                            styles.f13,
                          ]}>{`₹ ${loanAmount}`}</Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.loanAmt')}
                        </Text>
                      </View>
                      <View style={styles.subContainer}>
                        <Text
                          style={[
                            styles.text4,
                            styles.f13,
                          ]}>{`₹ ${loanEligibility}`}</Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.loanEli')}
                        </Text>
                      </View>
                      <View style={styles.subContainer}>
                        <Text style={[styles.text4, styles.f13]}>
                          {creditScore}
                        </Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.credScore')}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.row4, styles.mt10]}>
                      <View style={styles.subContainer}>
                        <Text
                          style={[styles.text4, styles.f13]}>{`₹ ${emi}`}</Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.emiAmt')}
                        </Text>
                      </View>
                      <View style={styles.subContainer}>
                        <Text
                          style={[
                            styles.text4,
                            styles.f13,
                          ]}>{`${interestRate} %`}</Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.intRate')}
                        </Text>
                      </View>
                      <View style={styles.subContainer}>
                        <Text style={[styles.text4, styles.f13]}>{tenure}</Text>
                        <Text style={styles.text4}>
                          {t('sanctionLetter.tenure')}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>

                  <View style={styles.row5}>
                    <Text style={styles.text3}>{`${t(
                      'sanctionLetter.congrats',
                    )}`}</Text>
                    {/* <View style={styles.mt5}>
                    <Text style={styles.text5}>
                      {`${t('sanctionLetter.text1')}`}
                      <Text style={styles.text3}>{`${t(
                        'sanctionLetter.text2',
                      )}`}</Text>
                      <Text style={styles.text5}>{`${t(
                        'sanctionLetter.text3',
                      )}`}</Text>{' '}
                      <Text style={styles.text3}>{`${t(
                        'sanctionLetter.text4',
                      )}`}</Text>
                      <Text style={styles.text5}>{`${t(
                        'sanctionLetter.text5',
                      )}`}</Text>
                    </Text>
                  </View> */}
                  </View>

                  <View style={styles.row6}>
                    <LinearGradient
                      style={styles.btnContainer}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      colors={['#575859', '#000000']}>
                      <TouchableOpacity style={styles.btnContainer}>
                        <Image
                          source={Images.whiteCurvedArrow}
                          resizeMode="contain"
                          style={styles.image2}
                        />
                        <Text style={styles.text6}>
                          {t('sanctionLetter.coApplicant')}
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                    <TouchableOpacity style={styles.btnContainer1}>
                      <Image
                        source={Images.blackCurvedArrow}
                        resizeMode="contain"
                        style={styles.image2}
                      />
                      <Text style={styles.text5}>
                        {t('sanctionLetter.editDetails')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.btnContainer1}>
                      <Image
                        source={Images.share}
                        resizeMode="contain"
                        style={styles.image2}
                      />
                      <Text style={styles.text5}>
                        {t('sanctionLetter.share')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.row7}>
                    <CustomButton
                      title={t('sanctionLetter.compLoan')}
                      buttonHeight={heightPixel(50)}
                      type={CUSTOM_BUTTON_TYPES.DEFAULT}
                      buttonColor={colors.primary.sanctionRed}
                      customButtonTextStyle={styles.customTextStyle}
                    />
                    <CustomButton
                      title={t('sanctionLetter.assignLead')}
                      buttonHeight={heightPixel(40)}
                      type={CUSTOM_BUTTON_TYPES.DEFAULT}
                      buttonColor={colors.primary.fillGrey}
                      customButtonTextStyle={styles.customTextStyle1}
                      customButtonStyle={{marginVertical: heightPixel(15)}}
                    />
                  </View>
                  <Image
                    source={Images.attach}
                    resizeMode="contain"
                    style={styles.image3}
                  />
                </View>
              </View>
            </Card>
            <View style={styles.homeBtnContainer}>
              <CustomButton
                title={'Back To Home'}
                buttonWidth={screen.w * 0.92}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.buttonGreenNew}
                handleButtonPress={() => navigation.navigate('Home')}
              />
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenPreSanctionLetter;

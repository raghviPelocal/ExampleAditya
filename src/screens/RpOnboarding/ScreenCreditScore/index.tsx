import {
  View,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  ActivityIndicator,
  BackHandler, TouchableOpacity
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { consoleDebug, screen } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import ComponentScore from './Components/ComponentScore';
import CustomModal from '@components/CustomModal';
import { Images } from '@assets/Images';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import {
  clearCreditScoreData,
  fetchCreditScore,
} from './Redux/sliceRpCreditScore';
import If from '@components/If';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import { ToastError } from '@utils/ToastUtil';


const TAG = 'ScreenCreditScore';

const ScreenCreditScore = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const dispatch = useDispatch();
  const { creditScoreResponse, isLoadingCreditScore, creditScoreError } =
    useSelector((state: rootState) => state.reducerRpCreditScore);

  useEffect(() => {
    dispatch(fetchCreditScore());
    return () => {
      consoleDebug({ tag: `${TAG}: Cleanup Function` });
      dispatch(clearCreditScoreData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (creditScoreError === 'goBack') {
      navigation.goBack();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [creditScoreError]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  const getCreditScore = (text: string) => {
    if (text) {
      return Number(text) > -1 ? Number(text) : -1;
    } else {
      return 0;
    }
  };

  // const isCibilOk = () => {
  //   return !(
  //     getCreditScore(creditScoreResponse?.data?.credit_score ?? '0') < 650 &&
  //     getCreditScore(creditScoreResponse?.data?.credit_score ?? '0') >= 0
  //   );
  // };

  // const onPressContinue = () => {
  //   if (isCibilOk()) {
  //     navigation.navigate('ScreenUploadSelfie');
  //   } else {
  //     setModalVisible(true);
  //   }
  // };

  const onPressContinue = () => {
    const cibilScore = getCreditScore(creditScoreResponse?.data?.credit_score ?? '0');

    if (cibilScore === -1) {
      navigation.navigate('ScreenUploadSelfie');
      return;
    }

    if (cibilScore > 1 && cibilScore < 650) {
      ToastError('Your minimum Credit Score is less than 650. You are not Eligible to onboard.');
      return;
    }
    navigation.navigate('ScreenUploadSelfie');
  };


  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <SafeAreaView style={styles.mainContainer}>
          <View style={styles.partnerLogoContainer}>
            <PartnerLogoHeader />
          </View>
          <If condition={!isLoadingCreditScore}>
            <View style={styles.headerContainer}>
              {/* <If condition={isCibilOk()}>
                <Text style={styles.text1}>{`${t('creditScore.congrats')} ${creditScoreResponse?.data?.firstname
                  }`}</Text>

                <Text style={styles.text2}>{t('creditScore.subHeading')}</Text>
              </If> */}
              <If condition={getCreditScore(creditScoreResponse?.data?.credit_score ?? '0') >= 650}>
                <Text style={styles.text1}>{`${t('creditScore.congrats')} ${creditScoreResponse?.data?.firstname}`}</Text>
                <Text style={styles.text2}>{t('creditScore.subHeading')}</Text>
              </If>
            </View>
          </If>
          <If condition={!isLoadingCreditScore}>
            <View style={styles.container1}>
              <ComponentScore
                score={getCreditScore(
                  creditScoreResponse?.data?.credit_score ?? '0',
                )}
              />
            </View>
            <View style={styles.successTextContainer}>
              <Text style={styles.text3}>
                {t('creditScore.congratulation')}
              </Text>
              <Text style={styles.text3}>{t('creditScore.successText')}</Text>
            </View>
          </If>
          <If condition={!isLoadingCreditScore}>
            <View style={styles.footerContainer}>
              <View style={styles.btnContainer}>
                <CustomButton
                  title={t('creditScore.continue')}
                  buttonWidth={screen.w * 0.85}
                  type={CUSTOM_BUTTON_TYPES.DEFAULT}
                  buttonColor={colors.primary.buttonGreenNew}
                  handleButtonPress={onPressContinue}
                />
                <View style={styles.btnContainer}>
                  <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
                    <Text style={styles.goBackText}>Go Back</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </If>
          <If condition={isLoadingCreditScore}>
            <ActivityIndicator
              size={'large'}
              color={colors.primary.pinkRed}
              style={styles.loaderStyle}
            />
          </If>
          <CustomModal
            visible={modalVisible}
            onClose={() => {
              setModalVisible(false);
              setTimeout(() => {
                navigation.navigate('ScreenSignIn');
              }, 250);
            }}
            modalText={t('creditScore.test')}
            image={Images.danger}
            customImageStyle={styles.modalImage}
            customTextStyle={styles.modalText}
            modalButtonTitle={t('eligibleCibilScore.exit')}
          />
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenCreditScore;

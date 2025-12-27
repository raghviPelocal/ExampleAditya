import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Linking,
  BackHandler,
} from 'react-native';
import React, { useEffect, useMemo } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { screen, widthPixel } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import { Images } from '@assets/Images';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import If from '@components/If';
import {
  clearGetDocketInfoData,
  fetchGetDocketInfo,
} from './Redux/sliceDocketInfo';
import { ToastError } from '@utils/ToastUtil';
import GoBackButton from '@components/GoBackButton';

export const cropType = 'sqr';

const SignedDocScreen = ({ navigation, route }) => {
  const { colors } = useTheme();
  const { refId, docket_id, document_id } = route?.params;
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const dispatch = useDispatch();

  const { dataGetDocketInfo, errorGetDocketInfo, isLoadingGetDocketInfo } =
    useSelector((state: rootState) => state.reducerSignedDocScreen);

  const source = {
    uri: dataGetDocketInfo?.data,
    cache: true,
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (errorGetDocketInfo) {
      ToastError(errorGetDocketInfo);
    }
  }, [errorGetDocketInfo]);

  // useEffect(() => {
  //   dispatch(
  //     fetchGetDocketInfo({
  //       docket_id: docket_id ?? '',
  //       document_id: document_id.toString() ?? '0',
  //     }),
  //   );
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  useEffect(() => {
    return () => {
      dispatch(clearGetDocketInfoData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <If condition={dataGetDocketInfo?.statusCode === 200}>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>{t('eSign.signedDoc.eSigned')}</Text>
          <Text style={styles.text2}>{`${t('eSign.pdfViewer.documentId')}${refId?.toString() ?? ''
            }`}</Text>
        </View>
      </If>
      <If condition={dataGetDocketInfo?.statusCode === 200}>
        <TouchableOpacity
          onPress={() => {
            Linking.openURL(source.uri ?? '');
          }}
          style={styles.pdfIconStyle}>
          <Image
            source={Images.pdfIcon}
            resizeMode="contain"
            style={styles.pdfLogo}
          />
        </TouchableOpacity>
      </If>
      <If condition={isLoadingGetDocketInfo}>
        <ActivityIndicator
          size={'large'}
          color={colors.primary.pinkRed}
          style={styles.loaderStyle}
        />
      </If>
      <If
        condition={
          dataGetDocketInfo?.statusCode !== 200 && !isLoadingGetDocketInfo
        }>
        <View style={styles.refreshContainer}>
          <Text style={styles.refreshText}>
            {
              ' User E-sign process is incomplete, \nkindly sign doc and hit refresh.'
            }
          </Text>
          <CustomButton
            title={'Start Business with ABHFL'}
            buttonWidth={widthPixel(300)}
            customButtonStyle={styles.customButtonStyle}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            isLoading={isLoadingGetDocketInfo}
            handleButtonPress={() => {
              dispatch(
                fetchGetDocketInfo({
                  docket_id: docket_id ?? '',
                  document_id: document_id.toString() ?? '0',
                }),
              );
            }}
          />
        </View>
      </If>
      <If condition={dataGetDocketInfo?.statusCode === 200}> 
        <View style={styles.footerContainer}>
          <View style={styles.btnContainer}>
            <Text style={styles.bottomText}>
              {t('eSign.signedDoc.bottomText')}
            </Text>
            <CustomButton
              title={t('eSign.signedDoc.cta')}
              buttonWidth={screen.w * 0.85}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={() => {
                // navigation.navigate('LoadingAndSuccessScreen');
                navigation.navigate('QuestionFormScreen');
              }}
            />
          </View>
        </View>
      </If>
      <View style={styles.buttonWrapper}>
          <GoBackButton navigation={navigation} />
        </View>
      {/* {dataGetDocketInfo?.statusCode !== 200 && (
        <View style={styles.buttonWrapper}>
          <GoBackButton navigation={navigation} />
        </View>
      )} */}
    </SafeAreaView>
  );
};

export default SignedDocScreen;

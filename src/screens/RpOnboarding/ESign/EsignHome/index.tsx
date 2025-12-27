import {View, Text, SafeAreaView, Image, ScrollView,TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import Map from '@components/Map';
import NumberedItem from '@components/NumberedItem';
import {Images} from '@assets/Images';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {ToastError} from '@utils/ToastUtil';
import {clearGetSignedPdfData, fetchGetSignedPdf} from './Redux/sliceEsignHome';

export const cropType = 'sqr';

const EsignHome = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const {dataGetSignedPdf, isLoadingGetSignedPdf, errorGetSignedPdf} =
    useSelector((state: rootState) => state.reducerEsignHome);
  const docsData = [
    t('eSign.homeScreen.point1'),
    t('eSign.homeScreen.point2'),
    t('eSign.homeScreen.point3'),
  ];

  useEffect(() => {
    if (errorGetSignedPdf) {
      ToastError(errorGetSignedPdf);
    }
  }, [errorGetSignedPdf]);

  useEffect(() => {
    if (dataGetSignedPdf?.statusCode === 200) {
      navigation.navigate('PDFViewer');
    }
  }, [dataGetSignedPdf]);

  useEffect(() => {
    return () => {
      dispatch(clearGetSignedPdfData());
    };
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.text1}>{t('eSign.homeScreen.termsHeading')}</Text>
      </View>
      <ScrollView
        style={styles.scrollStyle}
        showsVerticalScrollIndicator={false}>
        <View style={styles.numberContainer}>
          <ScrollView style={styles.flex}>
            <Map
              data={docsData}
              render={(item, index) => (
                <NumberedItem index={index + 1} text={item} />
              )}
            />
          </ScrollView>
        </View>
      </ScrollView>
      <View style={styles.footerContainer}>
        <View style={styles.btnContainer}>
          <Image
            style={styles.imageStyle}
            source={Images.esignIllustration}
            resizeMode="contain"
          />
          <CustomButton
            title={t('eSign.homeScreen.cta')}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            isLoading={isLoadingGetSignedPdf}
            handleButtonPress={() => {
              dispatch(fetchGetSignedPdf());
            }}
          />
          <View style={styles.btnContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
              <Text style={styles.goBackText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EsignHome;

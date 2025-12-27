import { View, Text, SafeAreaView, ScrollView, BackHandler, TouchableOpacity } from 'react-native';
import React, { useEffect, useMemo } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { screen } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import Map from '@components/Map';
import NumberedItem from '@components/NumberedItem';

export const cropType = 'sqr';

const TermsScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const docsData = [
    t('eSign.termsScreen.point1'),
    t('eSign.termsScreen.point2'),
    t('eSign.termsScreen.point3'),
    t('eSign.termsScreen.point4'),
  ];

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
        <Text style={styles.text1}>{t('eSign.termsScreen.termsHeading')}</Text>
      </View>
      <ScrollView
        style={styles.scrollStyle}
        showsVerticalScrollIndicator={false}>
        <View style={styles.numberContainer}>
          <Map
            data={docsData}
            render={(item, index) => (
              <NumberedItem index={index + 1} text={item} />
            )}
          />
        </View>
      </ScrollView>
      <View style={styles.footerContainer}>
        <Text style={styles.text2Style}>{t('eSign.termsScreen.text2')}</Text>
        <Text style={styles.text3Style}>{t('eSign.termsScreen.text3')}</Text>
        <View style={styles.btnContainer}>
          <CustomButton
            title={t('eSign.termsScreen.cta')}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            handleButtonPress={() => {
              navigation.navigate('EsignHome');
            }}
          />
        </View>
        <View style={styles.btnContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
            <Text style={styles.goBackText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TermsScreen;

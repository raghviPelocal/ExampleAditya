import { View, SafeAreaView, Text, TouchableOpacity } from 'react-native';
import React, { useMemo } from 'react';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import Map from '@components/Map';
import GoBackButton from '@components/GoBackButton';

const TAG = 'ScreenBankAccountVerification';

interface RowItemProps {
  title: string;
}

const RowItem = (props: RowItemProps) => {
  const { title } = props;
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.rowContainer}>
      <Text style={styles.rowText}>{title}</Text>
    </View>
  );
};

const ScreenBankAccountVerification = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();

  const rowData = [
    { title: t('bankAccountVerification.accountNo') },
    { title: t('bankAccountVerification.bankName') },
    { title: t('bankAccountVerification.ifscCode') },
  ];

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoWrapper}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.subContainer}>
          <Text style={styles.textStyle1}>
            {t('bankAccountVerification.letsStart')}
          </Text>
          <Text style={styles.textStyle2}>
            {t('bankAccountVerification.bankAccountVerify')}
          </Text>
          <Text style={styles.textStyle3}>
            {t('bankAccountVerification.forCreditLabel')}
          </Text>
          <Text style={styles.textStyle4}>
            {t('bankAccountVerification.selectBankType')}
          </Text>
          <TouchableOpacity
            style={styles.cardView}
            onPress={() => navigation.navigate('ScreenAccountVerifiedSuccess')}>
            <View style={styles.cardSubView}>
              <Text style={styles.textStyle5}>
                {t('bankAccountVerification.verifyAccountDetails')}
              </Text>
              <Text style={styles.textStyle6}>
                {t('bankAccountVerification.completeDetailsLabel')}
              </Text>
            </View>
            <View style={styles.cardFooter}>
              <Map
                data={rowData}
                render={item => {
                  return <RowItem title={item.title} />;
                }}
              />
            </View>
          </TouchableOpacity>
          <Text style={styles.textStyle3}>
            {t('bankAccountVerification.footerContent')}
          </Text>
        </View>
        <View style={styles.buttonWrapper}>
            <GoBackButton navigation={navigation} />
          </View>
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenBankAccountVerification;

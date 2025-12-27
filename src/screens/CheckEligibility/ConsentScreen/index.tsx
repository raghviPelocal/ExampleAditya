import React, {useMemo} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import Map from '@components/Map';
import NumberedItem from '@components/NumberedItem';
import BackNextButtonFooter from '@components/BackNextButtonFooter';

const ConsentScreen = ({navigation}) => {
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const docsData = [
    t('checkEligibility.consent.point1'),
    t('checkEligibility.consent.point2'),
    t('checkEligibility.consent.point3'),
  ];
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.mainContainer}>
      <LogoHeader
        title={t('checkEligibility.consent.header')}
        navigation={navigation}
        canGoBack={true}
      />
      <ScrollView>
        <View style={styles.cardContainer}>
          <View style={styles.concentCardContainer}>
            <Text style={styles.titleText}>
              {t('checkEligibility.consent.title')}
            </Text>
            <Text style={styles.subTitle}>
              {t('checkEligibility.consent.subTitle')}
            </Text>
            <Text style={styles.subsubTitle}>
              {t('checkEligibility.consent.subSubTitle')}
            </Text>
            {/* <ScrollView style={styles.scrollStyle}> */}
            <View style={styles.numberContainer}>
              <Map
                data={docsData}
                render={(item, index) => (
                  <NumberedItem
                    index={index + 1}
                    text={item}
                    indexStyle={styles.indexStyle}
                    textStyle={styles.titleStyle}
                  />
                )}
              />
            </View>
            {/* </ScrollView> */}
            <Text style={styles.subTitle2}>
              {t('checkEligibility.consent.subTitle2')}
            </Text>
            <Text style={styles.subsub2Title}>
              {t('checkEligibility.consent.subSubTitle2')}
            </Text>
          </View>
        </View>
      </ScrollView>
      <BackNextButtonFooter
        nextButtonClick={() => {
          navigation.navigate('MobileScreen');
        }}
      />
    </View>
  );
};

export default ConsentScreen;

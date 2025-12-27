import {
  SafeAreaView,
  View,
  Text,
  Image,
  ImageSourcePropType,
  ScrollView,
} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import Map from '@components/Map';
import CustomButton from '@components/CustomButton';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {useLocale} from '@hooks/global/useLocale';
import {useDocReadyItems} from './constants/constants';
import GoBackButton from '@components/GoBackButton';

interface ComponentRowProps {
  title: string;
  imageIcon: ImageSourcePropType;
}

const ComponentRow = ({title, imageIcon}: ComponentRowProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const DOC_READY_ROW_ITEMS = useDocReadyItems();
  const imageStyle =
    title === DOC_READY_ROW_ITEMS[3].title
      ? styles.emojiIconStyle
      : styles.rowImageStyle;
  return (
    <View style={styles.rowContainer}>
      <Image source={imageIcon} resizeMode="contain" style={imageStyle} />
      <Text style={styles.rowText}>{title}</Text>
    </View>
  );
};

const ScreenDocReadyInformation = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const DOC_READY_ROW_ITEMS = useDocReadyItems();

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoWrapper}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.scrollContainer}>
        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          <View style={styles.subContainer}>
            <Text style={styles.textLabel1}>
              {t('rpDocReadyInfo.justLabel')}
            </Text>
            <View style={styles.numWrapper}>
              <Text style={styles.textLabel2}>
                {t('rpDocReadyInfo.twoText')}
              </Text>
            </View>
            <Text style={styles.textLabel3}>
              {t('rpDocReadyInfo.subHeaderLabel')}
            </Text>
          </View>
          <View style={styles.detailsWrapper}>
            <Text style={styles.textLabel4}>
              {t('rpDocReadyInfo.contentText')}
            </Text>
            <View style={styles.detailSubWrapper}>
              <Map
                data={DOC_READY_ROW_ITEMS}
                render={item => (
                  <ComponentRow title={item.title} imageIcon={item.imageIcon} />
                )}
              />
            </View>
          </View>
        </ScrollView>
      </View>
      <View style={styles.buttonWrapper}>
        <View style={styles.buttonMarginBottom}>
        <CustomButton
          type={CUSTOM_BUTTON_TYPES.DEFAULT}
          title={t('rpDocReadyInfo.continueLabel')}
          buttonColor={colors.primary.buttonGreenNew}
          buttonWidth="85%"
          handleButtonPress={() =>
            navigation.navigate('ScreenDistributionType')
          }
        />
        </View>      
        <GoBackButton navigation={navigation} />
      </View>
    </SafeAreaView>
  );
};

export default ScreenDocReadyInformation;

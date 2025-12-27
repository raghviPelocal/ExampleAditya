import React, {useEffect, useMemo} from 'react';
import {
  Image,
  ImageSourcePropType,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import {useDispatch, useSelector} from 'react-redux';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {Card} from '@rneui/base';
import {Images} from '@assets/Images';
import Map from '@components/Map';
import {
  clearEmploymentTypeData,
  postEmploymentType,
} from './Redux/sliceEmploymentType';
import {rootState} from '@services/redux/rootState';
import {Loader} from '@components/Loader';
import {consoleDebug} from '@utils/deviceUtils';
import {useIsFocused} from '@react-navigation/native';

const TAG = 'ScreenEmploymentType';

interface CardProps {
  cardTitle: string;
  cardSubTitle: string;
  cardImage: ImageSourcePropType;
  isButtonDisable: boolean;
  handlePress: () => void;
}

const ComponentCard = (props: CardProps) => {
  const {
    cardTitle = '',
    cardSubTitle = '',
    cardImage,
    isButtonDisable = false,
    handlePress,
  } = props;
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <ErrorBoundary tag={`${TAG}:ComponentCard`}>
      <Card containerStyle={styles.cardContainer}>
        <View style={styles.cardWrapper}>
          <View style={styles.wrapper1}>
            <Image
              source={cardImage}
              resizeMode="contain"
              style={styles.cardImage}
            />
            <View style={styles.subWrapper}>
              <Text style={styles.cardTitle}>{cardTitle}</Text>
              <Text style={styles.cardSubtitle}>{cardSubTitle}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={
              !isButtonDisable
                ? styles.listButton
                : [styles.listButton, styles.disableColor]
            }
            disabled={isButtonDisable}
            onPress={handlePress}>
            <Text style={styles.listButtonText}>
              {t('checkEligibility.employmentType.select')}
            </Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ErrorBoundary>
  );
};

const ScreenEmploymentType = ({navigation}) => {
  const isFocused = useIsFocused();
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const dispatch = useDispatch();
  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {employmentTypeData, isLoading} = useSelector(
    (state: rootState) => state.reducerEmploymentType,
  );

  const cardItems = [
    {
      cardImage: Images.employmentTypeImg1,
      cardTitle: t('checkEligibility.employmentType.title1'),
      cardSubTitle: t('checkEligibility.employmentType.subtitle1'),
      isButtonDisable: false,
    },
    {
      cardImage: Images.employmentTypeImg2,
      cardTitle: t('checkEligibility.employmentType.title2'),
      cardSubTitle: t('checkEligibility.employmentType.subtitle2'),
      isButtonDisable: true,
    },
    {
      cardImage: Images.employmentTypeImg3,
      cardTitle: t('checkEligibility.employmentType.title3'),
      cardSubTitle: t('checkEligibility.employmentType.subtitle3'),
      isButtonDisable: true,
    },
  ];

  useEffect(() => {
    if (employmentTypeData?.statusCode === 200) {
      navigation.navigate('ScreenNetMonthSalary');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employmentTypeData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `Check Eligibility ${TAG}: Cleanup Function`});
      dispatch(clearEmploymentTypeData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const onPressSelect = (title: string) => {
    const postEmploymentTypeRequestBody = {
      lead_id: ceLeadDataId,
      employment_type: title,
    };
    dispatch(postEmploymentType(postEmploymentTypeRequestBody));
  };

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('checkEligibility.employmentType.header')}
          navigation={navigation}
          canGoBack={true}
        />
        <View style={styles.headerWrapper}>
          <Text style={styles.title}>
            {t('checkEligibility.employmentType.title')}
          </Text>
          <Text style={styles.subtitle}>
            {t('checkEligibility.employmentType.header')}
          </Text>
        </View>
        <Map
          data={cardItems}
          render={item => (
            <ComponentCard
              cardImage={item.cardImage}
              cardTitle={item.cardTitle}
              cardSubTitle={item.cardSubTitle}
              isButtonDisable={item.isButtonDisable}
              handlePress={() => onPressSelect(item.cardTitle)}
            />
          )}
        />
        <Loader show={isLoading} />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenEmploymentType;

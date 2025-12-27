import {
  Text,
  SafeAreaView,
  Keyboard,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {Image} from 'react-native';
import {Images} from '@assets/Images';
import CustomSlider from '@components/CustomSlider';
import {addThousandSeparator, consoleDebug} from '@utils/deviceUtils';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  clearCEMonthlyObligationData,
  postMonthlyObligation,
} from './Redux/sliceCEMonthlyObligation';
import {TouchableWithoutFeedback} from 'react-native';
import If from '@components/If';

const TAG = 'ScreenMonthlyObligation';

const MIN_SLIDER_VALUE = 0;
const MAX_SLIDER_VALUE = 1000000;
const STEP_VALUE = 50000;

const ScreenMonthlyObligation = ({navigation}) => {
  const isFocused = useIsFocused();
  const textInputRef = useRef<TextInput>(null);
  const {translate: t} = useLocale();
  const [value, setValue] = useState<number>(MIN_SLIDER_VALUE);
  const [error, setError] = useState<string>('');
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const dispatch = useDispatch();
  const {ceLeadDataId} = useSelector(
    (state: rootState) => state.reducerCEPhoneOtp,
  );
  const {ceMonthlyObligationData, isLoading} = useSelector(
    (state: rootState) => state.reducerCEMonthlyObligation,
  );

  const onChangeText = (text: string) => {
    // Remove non-numeric characters and parse the number
    const parsedValue = parseInt(text.replace(/\D/g, ''), 10);
    if (!isNaN(parsedValue)) {
      setValue(parsedValue);
    } else {
      setValue(0); // Set a default value if parsing fails
    }
  };

  const formatValueForTextInput = (num: number) => {
    return addThousandSeparator(num);
  };

  useEffect(() => {
    if (value >= MIN_SLIDER_VALUE || value <= MAX_SLIDER_VALUE) {
      setError('');
    }
  }, [value]);

  useEffect(() => {
    if (ceMonthlyObligationData?.statusCode === 200) {
      navigation.navigate('ScreenCeFetchCibil');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ceMonthlyObligationData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: `Check Eligibility ${TAG}: Cleanup Function`});
      dispatch(clearCEMonthlyObligationData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const handlePress = () => {
    if (value < MIN_SLIDER_VALUE || value > MAX_SLIDER_VALUE) {
      setError('*Please enter amount between 0 to 10L');
    } else {
      const monthlyObligationRequestBody = {
        lead_id: ceLeadDataId,
        monthly_obligation: value,
      };
      dispatch(postMonthlyObligation(monthlyObligationRequestBody));
    }
  };

  const onPressCustomAmount = () => {
    textInputRef?.current?.focus(); // Focus on TextInput when "Custom Amount" is pressed
  };

  const onBlurTextInput = () => {
    Keyboard.dismiss(); // Dismiss the keyboard when TextInput loses focus
  };

  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <LogoHeader
          title={t('slider.monthObligation')}
          navigation={navigation}
          canGoBack={true}
        />
        <TouchableWithoutFeedback onPress={onBlurTextInput}>
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            <TextInput
              ref={textInputRef}
              style={styles.amountValue}
              value={formatValueForTextInput(value)}
              onChangeText={onChangeText}
              keyboardType="number-pad"
              onBlur={onBlurTextInput}
              maxLength={9}
            />
            <TouchableOpacity
              style={styles.inputBorder}
              onPress={onPressCustomAmount}>
              <Text style={styles.inputStyle}>{t('slider.customAmount')}</Text>
            </TouchableOpacity>
            <If condition={!!error}>
              <Text style={styles.errorStyle}>{error}</Text>
            </If>
            <Image
              source={Images.cardBgBlue}
              resizeMode="contain"
              style={styles.cardStyle}
            />
            <Text
              style={
                error
                  ? [styles.amountValue1, styles.customTop]
                  : styles.amountValue1
              }>
              {addThousandSeparator(value)}
            </Text>
            <CustomSlider
              value={value}
              onValueChange={num => {
                setValue(num);
                onBlurTextInput();
              }}
              minimumValue={MIN_SLIDER_VALUE}
              maximumValue={MAX_SLIDER_VALUE}
              step={STEP_VALUE}
              thumbTintColor="transparent"
            />
          </ScrollView>
        </TouchableWithoutFeedback>
        <BackNextButtonFooter
          nextButtonClick={handlePress}
          isLoading={isLoading}
          customTitle={t('slider.next')}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default ScreenMonthlyObligation;

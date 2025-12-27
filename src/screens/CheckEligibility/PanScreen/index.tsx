import React, {useEffect, useMemo, useState} from 'react';
import {View, ScrollView} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import BackNextButtonFooter from '@components/BackNextButtonFooter';
import CustomInputField from '@components/CustomInputField';
import {validatePanCard} from '@utils/ValidationUtil';

const PanScreen = ({navigation}) => {
  const {colors} = useTheme();
  const {translate: t} = useLocale();
  const [panNumber, setPanNumber] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [firstNameError, setFirstNameError] = useState<string>('');
  const [panNumberError, setPanNumberError] = useState<string>('');

  useEffect(() => {
    // Clear the first name error when the first name is being edited again
    if (firstName.trim() !== '' && firstNameError) {
      setFirstNameError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstName]);

  useEffect(() => {
    // Clear the PAN number error when the PAN number is being edited again
    if (panNumber.trim() !== '' && panNumberError) {
      setPanNumberError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panNumber]);

  const handelNext = () => {
    let firstNameErrorMsg = '';
    let panNumberErrorMsg = '';
    const nameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9]+$/;

    if (firstName === '') {
      firstNameErrorMsg = t('panCardItems.error1');
    } else if (firstName.length < 2) {
      firstNameErrorMsg = t('panCardItems.error2');
    } else if (!nameRegex.test(firstName.trim())) {
      firstNameErrorMsg = t('panCardItems.errorNotValid');
    }

    if (panNumber === '') {
      panNumberErrorMsg = t('panCardItems.error3');
    } else if (!validatePanCard(panNumber)) {
      panNumberErrorMsg = t('panCardItems.error4');
    }

    setFirstNameError(firstNameErrorMsg);
    setPanNumberError(panNumberErrorMsg);

    if (!firstNameErrorMsg && !panNumberErrorMsg) {
      navigation.navigate('ScreenCePanConfirmation', {
        panNumber: panNumber.trim(),
        firstName: firstName.trim(),
      });
    }
  };

  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.mainContainer}>
      <LogoHeader
        title={t('checkEligibility.panScreen.header')}
        navigation={navigation}
        canGoBack={true}
      />
      <ScrollView>
        <View style={styles.textViewStyle}>
          <CustomInputField
            inputHeader={t('panDetails.enterFName')}
            placeHolder={t('panDetails.enterFName')}
            value={firstName}
            error={firstNameError}
            setValue={setFirstName}
            autoCapitalize={'characters'}
          />
          <CustomInputField
            inputHeader={t('panDetails.panEnter')}
            placeHolder={t('panDetails.panEnter')}
            error={panNumberError}
            value={panNumber}
            setValue={setPanNumber}
            autoCapitalize={'characters'}
            maxLength={10}
          />
        </View>
      </ScrollView>
      <BackNextButtonFooter
        nextButtonClick={() => {
          handelNext();
        }}
      />
    </View>
  );
};

export default PanScreen;

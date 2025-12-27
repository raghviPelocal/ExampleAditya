import ActionSheet, {
  SheetManager,
  SheetProps,
} from 'react-native-actions-sheet';
import {View, Text, TouchableWithoutFeedback, Keyboard} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from '@react-navigation/native';
import CustomInputField from '@components/CustomInputField';

const AddressBottomSheet = (
  props: SheetProps<'checkEligibilityAddress-sheet'>,
) => {
  const [addressField1, setAddressField1] = useState<string>('');
  const [addressField2, setAddressField2] = useState<string>('');
  const [addressField3, setAddressField3] = useState<string>(
    props?.payload?.data?.addressSubTitle,
  );
  const [errorField1, setErrorField1] = useState<string>('');
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  useEffect(() => {
    if (addressField1?.length > 0) {
      setErrorField1('');
    }
  }, [addressField1]);

  const onPressSave = () => {
    if (!addressField1 && addressField1?.length === 0) {
      setErrorField1('*Required Field');
    } else {
      SheetManager.hide('checkEligibilityAddress-sheet');
      setTimeout(() => {
        navigation.navigate('ScreenAddressVerify', {
          addressField1,
          addressField2,
          addressField3,
        });
      }, 250);
    }
  };

  return (
    <ActionSheet containerStyle={styles.actionContainer}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View>
          <Text style={styles.title}>{t('pinCodeScreen.enterAddress')}</Text>
          <View style={styles.listDivider} />
          <View style={styles.inputWrapper}>
            <CustomInputField
              setValue={setAddressField1}
              inputHeader={t('pinCodeScreen.addressSheetLabel1')}
              placeHolder={t('pinCodeScreen.addressSheetLabel1')}
              value={addressField1}
              error={errorField1}
            />
            <CustomInputField
              setValue={setAddressField2}
              inputHeader={t('pinCodeScreen.addressSheetLabel2')}
              placeHolder={`${t('pinCodeScreen.addressSheetLabel2')} ${t(
                'pinCodeScreen.option',
              )}`}
              value={addressField2}
            />
            <CustomInputField
              setValue={setAddressField3}
              inputHeader={t('pinCodeScreen.addressSheetLabel3')}
              placeHolder={t('pinCodeScreen.addressSheetLabel3')}
              value={addressField3}
              editable={false}
              multiline
              customInputWrapperStyle={styles.customInputWrapper}
            />
          </View>
          <View style={styles.btnContainer}>
            <CustomButton
              title={t('newLeadForm.save')}
              buttonWidth={screen.w * 0.85}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonPurple}
              handleButtonPress={onPressSave}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ActionSheet>
  );
};

export default AddressBottomSheet;

import {
  View,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import React, { useMemo, useState } from 'react';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { screen } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import CustomInputField from '@components/CustomInputField';
import Checkbox from '@components/Checkbox';
import { useLocale } from '@hooks/global/useLocale';
import { Images } from '@assets/Images';

const ScreenRpEmailConfirmation = ({ route, navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [checkSelected, setCheckSelected] = useState<boolean>(false);
  const { translate: t } = useLocale();
  const email = route?.params?.emailFilled;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>
            {t('rpEmailVerification.headerText1')}
            <Text style={styles.text3}>
              {t('rpEmailVerification.headerText2')}
            </Text>
            <Text style={styles.text1}>
              {t('rpEmailVerification.headerText3')}
            </Text>
          </Text>
          <Text style={styles.text2}>
            {t('rpEmailVerification.headerText4')}
          </Text>
        </View>
        <View style={styles.flex}>
          <View style={styles.numberContainer}>
            <CustomInputField
              inputHeader={'Email ID'}
              placeHolder={'Enter your Email ID'}
              value={email}
              editable={false}
            />
          </View>
          <View style={styles.numberContainer}>
            <Checkbox
              title={t('rpEmailVerification.subscriptionText')}
              isSelected={checkSelected}
              setSelected={setCheckSelected}
              containerStyle={styles.checkBoxStyle}
              checkedBox={Images.greenChecked}
              uncheckedBox={Images.greenUnchecked}
            />
          </View>
        </View>
        <View style={styles.footerContainer}>
          <View style={styles.btnContainer}>
            <CustomButton
              title={'I Confirm. Continue'}
              buttonWidth={screen.w * 0.88}
              buttonHeight={60}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonGreenNew}
              handleButtonPress={() =>
                // navigation.navigate('ScreenBusinessLocation')
                navigation.navigate('ScreenRpAadharDetails')
              }
            />
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default ScreenRpEmailConfirmation;

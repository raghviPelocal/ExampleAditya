import {View, Text} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import {PARTNER_TYPE_OPTIONS} from './Constants/constants';
import GoBackButton from '@components/GoBackButton';

const ScreenPartnerType = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const disabled = false;
  const gradientColor = disabled
    ? [colors.primary.dividerGray, colors.primary.dividerGray]
    : [colors.primary.pinkRed, colors.primary.bluePurple];
  const titleColor = disabled
    ? colors.primary.dividerGray
    : colors.primary.black;

  const onPressButton = (title: string) => {
    navigation.navigate('ScreenRpPhoneVerification', {company_type: title});
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.parContainer}>
        <Text style={styles.text3}>
          {'How do you want to partner with us ?\nas a ....'}
        </Text>
        <View style={styles.container1}>
          <CustomButton
            title={PARTNER_TYPE_OPTIONS.INDIVIDUAL_PROPRIETOR}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.OUTLINED}
            gradientColor={gradientColor}
            disabled={disabled}
            titleColor={titleColor}
            handleButtonPress={() =>
              onPressButton(PARTNER_TYPE_OPTIONS.INDIVIDUAL_PROPRIETOR)
            }
          />
        </View>
        <View style={styles.container1}>
          <CustomButton
            title={PARTNER_TYPE_OPTIONS.PARTNERSHIP_LLP}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.OUTLINED}
            gradientColor={gradientColor}
            disabled={true}
            titleColor={titleColor}
            handleButtonPress={() =>
              onPressButton(PARTNER_TYPE_OPTIONS.PARTNERSHIP_LLP)
            }
          />
        </View>
        <View style={styles.container1}>
          <CustomButton
            title={PARTNER_TYPE_OPTIONS.PRIVATE_LIMITED}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.OUTLINED}
            gradientColor={gradientColor}
            disabled={true}
            titleColor={titleColor}
            handleButtonPress={() =>
              onPressButton(PARTNER_TYPE_OPTIONS.PRIVATE_LIMITED)
            }
          />
        </View>
      </View>
      <View style={styles.buttonWrapper}>
      <GoBackButton navigation={navigation} />
      </View>
    </View>
  );
};

export default ScreenPartnerType;

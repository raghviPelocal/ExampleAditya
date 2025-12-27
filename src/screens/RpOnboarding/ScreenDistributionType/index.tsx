import {View, Text} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import {DISTRIBUTION_TYPE_OPTIONS} from './Constants/constants';
import GoBackButton from '@components/GoBackButton';

const ScreenDistributionType = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.disContainer}>
        <Text style={styles.text1}>{'Distribution Type'}</Text>
        <View style={styles.container1}>
          <CustomButton
            title={DISTRIBUTION_TYPE_OPTIONS.REFERRAL_PARTNER}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.OUTLINED}
            gradientColor={[colors.primary.pinkRed, colors.primary.bluePurple]}
            handleButtonPress={() => navigation.navigate('ScreenPartnerType')}
          />
        </View>
        <View style={styles.container1}>
          <CustomButton
            title={DISTRIBUTION_TYPE_OPTIONS.DSA_DMA}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.OUTLINED}
            gradientColor={[colors.primary.pinkRed, colors.primary.bluePurple]}>
            <Text style={styles.text2}>
              {'(Direct Selling Agents/Direct Marketing Agents)'}
            </Text>
          </CustomButton>
        </View>
      </View>
      <View style={styles.buttonWrapper}>
      <GoBackButton navigation={navigation} />
      </View>
    </View>
  );
};

export default ScreenDistributionType;

import {View, StyleProp, ViewStyle} from 'react-native';
import React, {memo, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import CustomButton from '@components/CustomButton';
import {useLocale} from '@hooks/global/useLocale';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {spacing} from '@design-system';

type BackNextButtonFooterProps = {
  containerStyle?: StyleProp<ViewStyle>;
  nextButtonClick?: () => void;
  isLoading?: boolean;
  customTitle?: string;
};

const BackNextButtonFooter = (props: BackNextButtonFooterProps) => {
  const {containerStyle, nextButtonClick, isLoading, customTitle} = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(), []);
  const {translate: t} = useLocale();

  return (
    <View style={[styles.bottomBarContainer, containerStyle]}>
      <CustomButton
        title={customTitle || t('checkEligibility.continue')}
        buttonWidth={screen.w - spacing[4]}
        type={CUSTOM_BUTTON_TYPES.DEFAULT}
        buttonColor={colors.primary.buttonGreenNew}
        handleButtonPress={nextButtonClick}
        isLoading={isLoading}
      />
    </View>
  );
};

export default memo(BackNextButtonFooter);

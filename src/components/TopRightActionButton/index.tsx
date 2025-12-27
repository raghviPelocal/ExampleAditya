import React, { useMemo } from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';

type Props = {
  title?: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
};

const TopRightActionButton: React.FC<Props> = ({
  title = 'Return to RM Journey',
  onPress,
  containerStyle,
  textStyle,
  disabled = false,
}) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, disabled && styles.btnDisabled, containerStyle]}
    >
      <Text style={[styles.btnText, textStyle]} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default TopRightActionButton;

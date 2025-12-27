import {
  ActivityIndicator,
  DimensionValue,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {CUSTOM_BUTTON_TYPES} from './constants';
import LinearGradient from 'react-native-linear-gradient';
import {radius} from '@design-system';

interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  buttonColor?: string;
  buttonRadius?: number;
  buttonWidth?: DimensionValue;
  buttonHeight?: DimensionValue;
  customButtonStyle?: ViewStyle;
  customButtonTextStyle?: object;
  handleButtonPress?: () => void;
  type: string;
  gradientColor?: (string | number)[];
  titleColor?: string;
  disabled?: boolean;
  children?: any;
  isLoading?: boolean;
}
const CustomButton = (props: CustomButtonProps) => {
  const {
    title,
    buttonColor,
    buttonRadius,
    buttonWidth,
    buttonHeight,
    customButtonStyle,
    customButtonTextStyle,
    handleButtonPress,
    type = CUSTOM_BUTTON_TYPES.DEFAULT,
    gradientColor,
    titleColor,
    children,
    disabled,
    isLoading,
    ...rest
  } = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const buttonStyle: ViewStyle = {
    ...styles.buttonContainer,
    ...(buttonColor && {backgroundColor: buttonColor}),
    ...(buttonRadius && {borderRadius: buttonRadius}),
    ...(buttonWidth && {width: buttonWidth}),
    ...(buttonHeight && {height: buttonHeight}),
  };

  const titleStyle: ViewStyle = {
    ...(type === CUSTOM_BUTTON_TYPES.OUTLINED
      ? styles.buttonLabelOutline
      : styles.buttonLabel),
    ...customButtonTextStyle,
    ...(titleColor && {color: titleColor}),
  };

  if (disabled) {
    return (
      <TouchableOpacity
        style={[buttonStyle, customButtonStyle, styles.disableButton]}
        onPress={handleButtonPress}
        disabled={disabled || isLoading}
        {...rest}>
        {isLoading ? (
          <ActivityIndicator size={'small'} color={colors.primary.white} />
        ) : (
          <Text style={titleStyle}>{title}</Text>
        )}
        {children}
      </TouchableOpacity>
    );
  }

  if (type === CUSTOM_BUTTON_TYPES.DEFAULT) {
    return (
      <TouchableOpacity
        disabled={isLoading}
        style={[buttonStyle, customButtonStyle]}
        onPress={handleButtonPress}
        {...rest}>
        {isLoading ? (
          <ActivityIndicator size={'small'} color={colors.primary.white} />
        ) : (
          <Text style={titleStyle}>{title}</Text>
        )}
        {children}
      </TouchableOpacity>
    );
  }

  if (type === CUSTOM_BUTTON_TYPES.GRADIENT && gradientColor) {
    return (
      <TouchableOpacity
        onPress={handleButtonPress}
        {...rest}
        disabled={isLoading}>
        <LinearGradient
          style={[buttonStyle, customButtonStyle]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          colors={gradientColor}>
          {isLoading ? (
            <ActivityIndicator size={'small'} color={colors.primary.white} />
          ) : (
            <Text style={titleStyle}>{title}</Text>
          )}
          {children}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (type === CUSTOM_BUTTON_TYPES.OUTLINED && gradientColor) {
    return (
      <>
        <LinearGradient
          style={buttonStyle}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          colors={gradientColor}>
          <TouchableOpacity
            disabled={isLoading}
            activeOpacity={0.96}
            style={[
              styles.outlineContainer,
              {borderRadius: buttonRadius || radius[0.5] - 2},
            ]}
            onPress={handleButtonPress}
            {...rest}>
            {isLoading ? (
              <ActivityIndicator size={'small'} color={colors.primary.white} />
            ) : (
              <Text style={titleStyle}>{title}</Text>
            )}
            {children}
          </TouchableOpacity>
        </LinearGradient>
      </>
    );
  }
};

export default CustomButton;

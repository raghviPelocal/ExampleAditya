import {
  View,
  Text,
  TextInput,
  TextInputProps,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp
} from 'react-native';
import React, {useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import If from '@components/If';

interface CustomInputFieldProps extends TextInputProps {
  inputHeader?: string | React.ReactNode; 
  value: string;
  setValue?: (value: string) => void;
  placeHolder?: string;
  error?: string;
  // customInputHeaderStyle?: object;
  customInputHeaderStyle?: StyleProp<TextStyle>; 
  // customInputWrapperStyle?: ViewStyle;
  customInputWrapperStyle?: StyleProp<ViewStyle>;  
  showPrefix?: boolean;
  isLoading?: boolean;
  // customInputTextStyle?: TextStyle;
  customInputTextStyle?: StyleProp<TextStyle>; 
}

const CustomInputField = (props: CustomInputFieldProps) => {
  const {
    inputHeader,
    value,
    setValue,
    placeHolder,
    error,
    customInputHeaderStyle,
    customInputWrapperStyle,
    showPrefix = false,
    isLoading,
    customInputTextStyle,
    ...rest
  } = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const onChangeText = text => {
    if (text.startsWith('+91 ')) {
      setValue?.(text.substr(4)); // Remove the prefix before setting the value
    } else {
      setValue?.(text);
    }
  };

  const prefix = value && showPrefix ? '+91 ' : '';

  return (
    <View style={styles.inputMainContainer}>
      <If condition={!!inputHeader}>
        <Text style={[styles.inputHeader, customInputHeaderStyle]}>
          {inputHeader}
        </Text>
      </If>
      <View style={[styles.inputContainer, customInputWrapperStyle]}>
        {showPrefix && <Text style={styles.prefix}>{prefix}</Text>}
        <TextInput
          style={[styles.textInputStyle, customInputTextStyle]}
          accessible
          accessibilityLabel="EnterNumEdit"
          onChangeText={text => onChangeText(text)}
          contextMenuHidden
          selectTextOnFocus={false}
          value={value}
          placeholder={placeHolder}
          placeholderTextColor={colors.primary.textDarkGrey}
          {...rest}
        />
        <If condition={isLoading}>
          <ActivityIndicator size={'small'} color={colors.primary.pinkRed} />
        </If>
      </View>
      <If condition={!!error}>
        <Text style={styles.errorText}>{error}</Text>
      </If>
    </View>
  );
};

export default CustomInputField;

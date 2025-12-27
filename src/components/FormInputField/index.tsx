import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {Control, Controller, FieldValues} from 'react-hook-form';
import {
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import If from '@components/If';

interface FormInputFieldProps extends TextInputProps {
  control: Control<FieldValues>;
  customInputHeaderStyle?: ViewStyle;
  customInputWrapperStyle?: TextStyle;
  placeholder?: string;
  type?: 'mob';
  // title: string;
  title: string | React.ReactNode;
  keyValue: string;
  rules?: object;
  onClick?: () => void;
  clickable?: boolean;
  valueText?: string;
}

const FormInputField = (props: FormInputFieldProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {
    control,
    rules = {},
    customInputWrapperStyle,
    customInputHeaderStyle,
    placeholder,
    title,
    clickable,
    onClick,
    valueText,
    type,
    keyValue,
    ...rest
  } = props;

  return (
    <Controller
      name={keyValue}
      control={control}
      rules={rules}
      render={({field: {value, onChange, onBlur}, fieldState: {error}}) => {
        if (type === 'mob') {
          //for mobile number input type
          return (
            <View style={styles.inputMainContainer}>
              <Text style={[styles.inputHeader, customInputHeaderStyle]}>
                <Text style={styles.red}>{'*'}</Text>
                {title}
              </Text>
              <View style={styles.mobileContainer}>
                <View style={styles.container91}>
                  <Text style={styles.text91}>{'+91'}</Text>
                </View>
                <View style={[styles.inputContainer1, customInputWrapperStyle]}>
                  <TextInput
                    style={styles.textInputStyle}
                    accessible
                    accessibilityLabel="EnterNumEdit"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    contextMenuHidden
                    selectTextOnFocus={false}
                    value={value?.trim()}
                    placeholder={placeholder}
                    placeholderTextColor={colors.primary.textDarkGrey}
                    {...rest}
                  />
                </View>
              </View>
              <If condition={!!error}>
                <Text style={styles.errorText}>
                  {error?.message || 'Error'}
                </Text>
              </If>
            </View>
          );
        }
        return (
          <View style={styles.inputMainContainer}>
            <Text style={[styles.inputHeader, customInputHeaderStyle]}>
              {title}
            </Text>
            {clickable ? (
              <TouchableOpacity
                onPress={onClick}
                style={[styles.textInputContainer, customInputWrapperStyle]}>
                <Text
                  style={[
                    styles.text91,
                    valueText
                      ? {color: colors.primary.black}
                      : {color: colors.primary.textDarkGrey},
                  ]}>
                  {valueText ? valueText : placeholder}
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={[styles.inputContainer, customInputWrapperStyle]}>
                <TextInput
                  style={styles.textInputStyle}
                  accessible
                  accessibilityLabel="EnterNumEdit"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  contextMenuHidden
                  selectTextOnFocus={false}
                  value={value?.trim()}
                  placeholder={placeholder}
                  placeholderTextColor={colors.primary.textDarkGrey}
                  {...rest}
                />
              </View>
            )}
            <If condition={!!error}>
              <Text style={styles.errorText}>{error?.message || 'Error'}</Text>
            </If>
          </View>
        );
      }}
    />
  );
};

export default FormInputField;

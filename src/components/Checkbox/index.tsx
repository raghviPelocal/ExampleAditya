import {
  TouchableOpacity,
  Image,
  Text,
  ImageSourcePropType,
  View,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import React, {memo, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {Images} from '@assets/Images';

type CheckBoxProps = {
  icon?: ImageSourcePropType;
  checkedBox?: ImageSourcePropType;
  uncheckedBox?: ImageSourcePropType;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  title?: string;
  isSelected: boolean;
  setSelected?: (value: boolean) => void;
  optionalFunction?: () => void;
  isFilterModal?: boolean;
  disabled?: boolean;
};

const CheckBox = (props: CheckBoxProps) => {
  const {
    icon,
    title,
    isSelected,
    setSelected = (data = false) => {},
    optionalFunction = undefined,
    isFilterModal = false,
    containerStyle,
    disabled,
    checkedBox,
    uncheckedBox,
    titleStyle,
  } = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  if (isFilterModal) {
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={() => {
          if (optionalFunction) {
            optionalFunction();
          } else {
            setSelected(!isSelected);
          }
        }}>
        {icon ? (
          <>
            <View style={styles.iconContainer}>
              <Image source={icon} style={styles.icon} />
              <Text style={styles.labelText}>{title}</Text>
            </View>
            <Image
              source={isSelected ? Images.checkedBox : Images.uncheckedBox}
              style={styles.icon}
            />
          </>
        ) : (
          <>
            <Text style={styles.withoutSpacingLabelText}>{title}</Text>
            <Image
              source={isSelected ? Images.checkedBox : Images.uncheckedBox}
              style={styles.icon}
            />
          </>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.mainContainer, containerStyle]}
      onPress={() => {
        if (optionalFunction) {
          optionalFunction();
        } else {
          setSelected(!isSelected);
        }
      }}>
      <Image
        source={
          isSelected
            ? checkedBox
              ? checkedBox
              : Images.checkedBox
            : uncheckedBox
            ? uncheckedBox
            : Images.uncheckedBox
        }
        style={styles.icon}
      />
      <Text style={[styles.labelText, titleStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default memo(CheckBox);

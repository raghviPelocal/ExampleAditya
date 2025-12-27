import {Text, View, StyleProp, ViewStyle, TextStyle} from 'react-native';
import React, {memo, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';

type NumberedItemProps = {
  text: string;
  index?: number;
  indexStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const NumberedItem = (props: NumberedItemProps) => {
  const {text, index, textStyle, indexStyle, containerStyle} = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={[styles.containerStyle, containerStyle]}>
      <Text style={[styles.indexStyle, indexStyle]}>{`${index}.`}</Text>
      <Text style={[styles.textStyle, textStyle]}>{`${text}`}</Text>
    </View>
  );
};

export default memo(NumberedItem);

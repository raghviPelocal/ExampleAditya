import {View, TouchableOpacity} from 'react-native';
import React, {memo, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {LeadStatusItemTypes} from '..';
import {Text} from 'react-native';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
type LeadStatusItemProps = {
  item: LeadStatusItemTypes;
  navigation: NavigationProp<ParamListBase>;
};

const LeadStatusItem = (props: LeadStatusItemProps) => {
  const {item} = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <TouchableOpacity disabled={true}>
      <View style={styles.container}>
        <View style={[styles.container1 /* , {backgroundColor: item.color} */]}>
          <Text style={styles.text1}>Count</Text>
          <Text style={styles.text2}>{item.count}</Text>
        </View>
        <View
          style={[
            styles.container2,
            {backgroundColor: item.color, borderColor: item.color},
          ]}>
          <View style={styles.container3}>
            <Text style={styles.text3}>{'Amount (₹Cr)'}</Text>
            <Text style={styles.text4} numberOfLines={1}>
              {item.amount}
            </Text>
          </View>
        </View>
        <Text style={styles.text5}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default memo(LeadStatusItem);

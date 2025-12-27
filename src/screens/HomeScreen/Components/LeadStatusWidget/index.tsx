import {ActivityIndicator, ScrollView, View} from 'react-native';
import React, {useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import LeadStatusItem from './LeadStatusItem';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import {GetLeadCountData} from '@screens/HomeScreen/Constants/constants';

type LeadStatusWidgetProps = {
  data?: GetLeadCountData;
  isLoading: boolean;
  navigation: NavigationProp<ParamListBase>;
  show?: boolean;
};
export type LeadStatusItemTypes = {
  id: string;
  title: string;
  amount: string;
  count: number;
  color: string;
};

function LeadStatusWidget(props: LeadStatusWidgetProps) {
  const {navigation, data, isLoading, show = true} = props;
  const {colors} = useTheme();
  const convertToCrores = number => {
    // 1 crore = 10,000,000
    var crores = number / 10000000;
    // Rounding to 2 digits after the decimal point
    return crores.toFixed(2);
  };

  const styles = useMemo(() => getStyles(colors), [colors]);

  if (!show) {
    return null;
  }
  return (
    <View style={styles.rowStyleContainer}>
      {isLoading ? (
        <ActivityIndicator size={'large'} color={colors.primary.pinkRed} />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.rowStyle}>
            <LeadStatusItem
              item={{
                id: '1',
                title: 'Leads',
                amount:
                  convertToCrores(data?.Logins?.sum ?? 0).toString() ?? '',
                count: data?.Logins?.count ?? 0,
                color: '#4A88AC',
              }}
              navigation={navigation}
            />
            <LeadStatusItem
              item={{
                id: '1',
                title: 'Logins',
                amount: convertToCrores(0).toString() ?? '',
                // convertToCrores(data?.Logins?.sum ?? 0).toString() ?? '',
                count: 0,
                // count: data?.Logins?.count ?? 0,
                color: '#4A88AC',
              }}
              navigation={navigation}
            />
            <LeadStatusItem
              item={{
                id: '2',
                title: 'Sanctions',
                amount:
                  convertToCrores(data?.Sanctioned?.sum ?? 0).toString() ?? '',
                count: data?.Sanctioned?.count ?? 0,
                color: '#F5B614',
              }}
              navigation={navigation}
            />

            <LeadStatusItem
              item={{
                id: '4',
                title: 'Disbursement',
                amount:
                  convertToCrores(data?.Disbursement?.sum ?? 0).toString() ??
                  '',
                count: data?.Disbursement?.count ?? 0,
                color: '#61BC5B',
              }}
              navigation={navigation}
            />
            <LeadStatusItem
              item={{
                id: '3',
                title: 'Rejected',
                amount:
                  convertToCrores(data?.Rejected?.sum ?? 0).toString() ?? '',
                count: data?.Rejected?.count ?? 0,
                color: '#8A8A8A',
              }}
              navigation={navigation}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

export default LeadStatusWidget;

// features/CustomerList/index.tsx

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import getStyles from './style';
import { rootState } from '@services/redux/rootState'; // Your root reducer type
import { Customer } from './Constants/constants';

// If you want to use your theme hook
// import { useTheme } from '@hooks/global/useTheme';

const CustomerList = ({navigation}) => {
  // const { colors } = useTheme();
  const styles = getStyles();

  // For dummy data, could also just import DUMMY_CUSTOMERS directly
  const customers: Customer[] = useSelector((state: rootState) => state.reducerCustomerList.customers);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.titleWrapper}>
        <View style={styles.iconLarge}>
          {/* User Icon - you can replace with your vector icon */}
          <Text style={{ fontSize: 22, color: '#888' }}>👤</Text>
        </View>
        <View>
          <Text style={styles.mainTitle}>Customer</Text>
          <Text style={styles.subtitle}>{customers.length} items</Text>
        </View>
      </View>

      {customers.map((customer, idx) => (
        <View key={customer.id} style={styles.card}>
          <View style={styles.customerHeader}>
            <View style={styles.avatarIcon}>
              <Text style={{ fontSize: 14, color: '#fff' }}>👤</Text>
            </View>
            <Text style={styles.name}>{customer.name}</Text>
          </View>
          {customer.mobile ? (
            <View style={styles.row}>
              <Text style={styles.label}>Mobile:</Text>
              <Text style={styles.value}>{customer.mobile}</Text>
            </View>
          ) : null}
          {customer.email ? (
            <View style={styles.row}>
              <Text style={styles.label}>Email:</Text>
              <Text style={styles.value}>{customer.email}</Text>
            </View>
          ) : null}
          {customer.pan ? (
            <View style={styles.row}>
              <Text style={styles.label}>PAN No.:</Text>
              <Text style={styles.value}>{customer.pan}</Text>
            </View>
          ) : null}
          {customer.dob ? (
            <View style={styles.row}>
              <Text style={styles.label}>Date Of Birth:</Text>
              <Text style={styles.value}>{customer.dob}</Text>
            </View>
          ) : null}
          {customer.gender ? (
            <View style={styles.row}>
              <Text style={styles.label}>Gender:</Text>
              <Text style={styles.value}>{customer.gender}</Text>
            </View>
          ) : null}
          {customer.pincode ? (
            <View style={styles.row}>
              <Text style={styles.label}>Pincode:</Text>
              <Text style={styles.value}>{customer.pincode}</Text>
            </View>
          ) : null}

          {customer.action ? (
            <View style={styles.row}>
              <Text style={styles.label}>Action</Text>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => navigation.navigate('BankingInformationScreen', { customerId: customer.id })}
              >
                <Text style={styles.actionText}>{customer.action}</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
};

export default CustomerList;

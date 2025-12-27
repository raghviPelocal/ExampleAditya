import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, LayoutAnimation, Platform, UIManager } from 'react-native';
import getStyles from './style';
import { DUMMY_ACCOUNT_INFO, DUMMY_BANK_INFO } from './Constants/constants';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const AccountAndBankInformationScreen = () => {
  const styles = getStyles();

  const [showAccount, setShowAccount] = useState(false);
  const [showBank, setShowBank] = useState(false);

  const toggleAccount = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowAccount(v => !v);
  };
  const toggleBank = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowBank(v => !v);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Banking Details</Text>

      {/* Account Information */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.sectionHeader} onPress={toggleAccount}>
          <Text style={{ fontSize: 19 }}>{showAccount ? '▼' : '▶'}</Text>
          <Text style={styles.sectionHeaderText}>Account Information</Text>
        </TouchableOpacity>
        {showAccount && (
          <View>
            <View style={styles.row}><Text style={styles.label}>Full Name</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.fullName}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Mobile Number</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.mobileNumber}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Email</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.email}</Text></View>
            <View style={styles.row}><Text style={styles.label}>PAN Number</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.panNumber}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Date Of Birth</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.dob}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Gender</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.gender}</Text></View>
            <View style={[styles.row, styles.lastRow]}><Text style={styles.label}>Branch</Text><Text style={styles.value}>{DUMMY_ACCOUNT_INFO.branch}</Text></View>
          </View>
        )}
      </View>

      {/* Bank Information */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.sectionHeader} onPress={toggleBank}>
          <Text style={{ fontSize: 19 }}>{showBank ? '▼' : '▶'}</Text>
          <Text style={styles.sectionHeaderText}>Bank Information</Text>
        </TouchableOpacity>
        {showBank && (
          <View>
            <View style={styles.row}><Text style={styles.label}>Bank Name</Text><Text style={styles.value}>{DUMMY_BANK_INFO.bankName}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Account Number</Text><Text style={styles.value}>{DUMMY_BANK_INFO.accountNumber}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Vintage of the Account</Text>
              <Text style={styles.value}>{DUMMY_BANK_INFO.vintageYear} Years  {DUMMY_BANK_INFO.vintageMonth} Month</Text>
            </View>
            <View style={styles.row}><Text style={styles.label}>Account Type</Text><Text style={styles.value}>{DUMMY_BANK_INFO.accountType}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Statement From</Text><Text style={styles.value}>{DUMMY_BANK_INFO.statementFrom}</Text></View>
            <View style={styles.row}><Text style={styles.label}>Statement To</Text><Text style={styles.value}>{DUMMY_BANK_INFO.statementTo}</Text></View>
            <View style={[styles.row, styles.lastRow]}><Text style={styles.label}>Account Category</Text><Text style={styles.value}>{DUMMY_BANK_INFO.accountCategory}</Text></View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default AccountAndBankInformationScreen;

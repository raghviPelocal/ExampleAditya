// --- move this OUTSIDE the parent component (or new file) ---
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Picker } from '@react-native-picker/picker';
import CustomInputField from '@components/CustomInputField';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';

export type BankForm = {
  id: string;
  collapsed: boolean;
  form: {
    bankName: string;
    accountNumber: string;
    vintageYears: string;
    vintageMonths: string;
    accountType: string;
    statementFrom: string; 
    statementTo: string; 
    accountCategory: string;
  };
};


type BankFormCardProps = {
  card: BankForm;
  index: number;
  styles: any;
  colors: any;
  setField: (id: string, key: keyof BankForm['form'], value: string) => void;
  toggleCollapse: (id: string) => void;
  toDDMMYYYY: (d: Date | string | undefined) => string;
  fromDDMMYYYY: (s?: string) => Date;
  BANK_OPTIONS: string[];
  ACCOUNT_TYPES: string[];
  ACCOUNT_CATEGORIES: string[];
  onSend: (id: string) => void;
};

export const BankFormCard = React.memo(function BankFormCard({
  card, index, styles, colors,
  setField, toggleCollapse, toDDMMYYYY, fromDDMMYYYY,
  BANK_OPTIONS, ACCOUNT_TYPES, ACCOUNT_CATEGORIES, onSend
}: BankFormCardProps) {
  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);
  const f = card.form;

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardHeader}
        activeOpacity={0.8}
        onPress={() => toggleCollapse(card.id)}
      >
        <Text style={styles.cardTitle}>{`Bank Details - ${index + 1}`}</Text>
        <Text style={styles.chevron}>{card.collapsed ? '+' : '−'}</Text>
      </TouchableOpacity>

      {!card.collapsed && (
        <>
          <Text style={styles.simpleLabel}><Text style={styles.redStar}>*</Text>Bank Name</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker
              selectedValue={f.bankName}
              onValueChange={(v) => setField(card.id, 'bankName', String(v))}
              style={styles.picker}
            >
              <Picker.Item label="Select" value="" />
              {BANK_OPTIONS.map((b) => (
                <Picker.Item key={b} label={b} value={b} />
              ))}
            </Picker>
          </View>

          {/* Account Number (no remounts, no autofocus) */}
          <CustomInputField
            inputHeader={<Text><Text style={styles.redStar}>* </Text>Account Number</Text>}
            value={f.accountNumber}
            setValue={(v: string) => {
              const clean = v.replace(/[^\d]/g, '');
              setField(card.id, 'accountNumber', clean);
            }}
            keyboardType="number-pad"
            // inputMode is fine to omit; TextInput uses keyboardType
            maxLength={20}
            placeHolder="Enter account number"
            customInputWrapperStyle={styles.input}
            autoFocus={false}  // if your component supports this
          />

          <Text style={styles.simpleLabel}><Text style={styles.redStar}>*</Text>Vintage of the Account</Text>
          <View style={styles.vintageRow}>
            <View style={styles.vintageCol}>
              <CustomInputField
                inputHeader={<Text>Years</Text>}
                value={f.vintageYears}
                setValue={(v: string) => setField(card.id, 'vintageYears', v.replace(/[^0-9]/g, ''))}
                keyboardType="number-pad"
                maxLength={2}
                placeHolder="0"
                customInputWrapperStyle={styles.input}
                autoFocus={false}
              />
            </View>
            <View style={styles.vintageCol}>
              <CustomInputField
                inputHeader={<Text>Months</Text>}
                value={f.vintageMonths}
                setValue={(v: string) => setField(card.id, 'vintageMonths', v.replace(/[^0-9]/g, ''))}
                keyboardType="number-pad"
                maxLength={2}
                placeHolder="0"
                customInputWrapperStyle={styles.input}
                autoFocus={false}
              />
            </View>
          </View>

          <Text style={styles.simpleLabel}><Text style={styles.redStar}>*</Text>Account Type</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker
              selectedValue={f.accountType}
              onValueChange={(v) => setField(card.id, 'accountType', String(v))}
              style={styles.picker}
            >
              <Picker.Item label="Select" value="" />
              {ACCOUNT_TYPES.map((t) => (
                <Picker.Item key={t} label={t} value={t} />
              ))}
            </Picker>
          </View>

          {/* Statement From */}
          <View style={styles.tapWrapper}>
            <CustomInputField
              inputHeader={<Text><Text style={styles.redStar}>*</Text>Statement From</Text>}
              value={f.statementFrom}
              setValue={(v: string) => setField(card.id, 'statementFrom', v)}
              placeHolder="DD-MM-YYYY"
              customInputWrapperStyle={styles.input}
              autoFocus={false}
            />
            <TouchableOpacity style={styles.absoluteTap} activeOpacity={0.9} onPress={() => setOpenFrom(true)} />
          </View>
          <DatePicker
            modal mode="date" open={openFrom}
            date={fromDDMMYYYY(f.statementFrom)}
            maximumDate={new Date()}
            onConfirm={(date) => { setOpenFrom(false); setField(card.id, 'statementFrom', toDDMMYYYY(date)); }}
            onCancel={() => setOpenFrom(false)}
          />

          {/* Statement To */}
          <View style={styles.tapWrapper}>
            <CustomInputField
              inputHeader={<Text><Text style={styles.redStar}>*</Text>Statement To</Text>}
              value={f.statementTo}
              setValue={(v: string) => setField(card.id, 'statementTo', v)}
              placeHolder="DD-MM-YYYY"
              customInputWrapperStyle={styles.input}
              autoFocus={false}
            />
            <TouchableOpacity style={styles.absoluteTap} activeOpacity={0.9} onPress={() => setOpenTo(true)} />
          </View>
          <DatePicker
            modal mode="date" open={openTo}
            date={fromDDMMYYYY(f.statementTo)}
            maximumDate={new Date()}
            onConfirm={(date) => { setOpenTo(false); setField(card.id, 'statementTo', toDDMMYYYY(date)); }}
            onCancel={() => setOpenTo(false)}
          />

          <Text style={styles.simpleLabel}><Text style={styles.redStar}>*</Text>Account Category</Text>
          <View style={[styles.pickerWrapper, styles.input]}>
            <Picker
              selectedValue={f.accountCategory}
              onValueChange={(v) => setField(card.id, 'accountCategory', String(v))}
              style={styles.picker}
            >
              <Picker.Item label="Select" value="" />
              {ACCOUNT_CATEGORIES.map((c) => (
                <Picker.Item key={c} label={c} value={c} />
              ))}
            </Picker>
          </View>

          <Text style={styles.note}>Note: Please ensure at least 6 months of statement are selected.</Text>

          <View style={styles.buttonsStack}>
            <CustomButton
              title="Send Link"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              handleButtonPress={() => onSend(card.id)}
              buttonWidth="100%"
              buttonColor={colors?.primary?.buttonGreenNew ?? '#2e7d32'}
            />
            <CustomButton
              title="Cancel"
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              handleButtonPress={() => toggleCollapse(card.id)}
              buttonWidth="100%"
              buttonColor={colors?.primary?.buttonPurple ?? '#6a1b9a'}
              customButtonStyle={styles.cancelBtn}
            />
          </View>
        </>
      )}
    </View>
  );
});

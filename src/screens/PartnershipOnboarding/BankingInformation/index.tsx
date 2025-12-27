import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, Alert, View } from 'react-native';
import { useSelector,useDispatch } from 'react-redux';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import { BankFormCard, type BankForm } from './BankFormCard'; 
import { fetchFinboxInitiateBank } from './Redux/sliceFinboxInitiateBank';
import { rootState } from '@services/redux/rootState';
import { ToastSuccess, ToastError } from '@utils/ToastUtil';
import { selectCanonicalLeadId } from '../../../../src/selectors/lead';


const toSlash = (ddmmyyyy: string) => ddmmyyyy.replaceAll('-', '/'); 
const safeLower = (s: string) => String(s || '').trim().toLowerCase();
const buildVintage = (years: string, months: string) =>
  `${Number(years || 0)}-${Number(months || 0)}`;

const toDDMMYYYY = (d: Date | string | undefined) => {
  if (!d) return '';
  if (typeof d === 'string') return d;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`; 
};

const fromDDMMYYYY = (s?: string) => {
  if (!s) return new Date();
  const [dd, mm, yyyy] = s.split('-').map(Number);
  const d = new Date(yyyy, (mm || 1) - 1, dd || 1);
  return Number.isNaN(d.getTime()) ? new Date() : d;
};

const monthsBetween = (a: Date, b: Date) =>
  (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());

// ---------- Types & options ----------
// type BankForm = {
//   id: string;
//   collapsed: boolean;
//   form: {
//     bankName: string;
//     accountNumber: string;
//     vintageYears: string;
//     vintageMonths: string;
//     accountType: string;
//     statementFrom: string; // DD-MM-YYYY
//     statementTo: string;   // DD-MM-YYYY
//     accountCategory: string;
//   };
// };

const BANK_OPTIONS = [
  'UNION BANK OF INDIA',
  'ICICI Bank',
  'HDFC Bank',
  'Axis Bank',
  'SBI'
];

const ACCOUNT_TYPES = ['Saving', 'Current', 'OD/CC'];
const ACCOUNT_CATEGORIES = ['Main Operating Account', 'Secondary Account', 'Other'];

const BankingInformationScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();

  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const leadId = useSelector(selectCanonicalLeadId);
  console.log('LEADID from selectCanonicalLeadId------>>', leadId);


const routeParams = (navigation?.getState?.() as any)?.routes?.slice(-1)?.[0]?.params || {};
const applicant_type = (routeParams.applicant_type as 'Applicant' | 'Co-Applicant') || 'Applicant';
const relation_id = Number(routeParams?.relation_id ?? leadId ?? 0);

console.log('applicant_type----->>',applicant_type);
console.log('relation_id----->>',relation_id);

const finboxState = useSelector((s: rootState) => s.reducerFinboxInitiateBank);

useEffect(() => {
  if (!finboxState) return;

  if (finboxState.data?.statusCode === 200) {
    ToastSuccess(finboxState.data.message || 'Link sent successfully');
  } else if (finboxState.error) {
    ToastError(finboxState.error);
  }
}, [finboxState]);


  const makeBlankCard = (n: number): BankForm => ({
    id: `bank-${n}`,
    collapsed: false,
    form: {
      bankName: '',
      accountNumber: '',
      vintageYears: '',
      vintageMonths: '',
      accountType: '',
      statementFrom: '',
      statementTo: '',
      accountCategory: '',
    },
  });

  const [cards, setCards] = useState<BankForm[]>([makeBlankCard(1)]);

  const setField = useCallback((id: string, key: keyof BankForm['form'], value: string) => {
    setCards(prev => prev.map(c => (c.id === id ? { ...c, form: { ...c.form, [key]: value } } : c)));
  }, []);

  const toggleCollapse = useCallback((id: string) => {
    setCards(prev => prev.map(c => (c.id === id ? { ...c, collapsed: !c.collapsed } : c)));
  }, []);

  const handleAddMore = useCallback(() => {
    setCards(prev => {
      const collapsedPrev = prev.map(c => ({ ...c, collapsed: true }));
      return [...collapsedPrev, makeBlankCard(prev.length + 1)];
    });
  }, []);

  const handleSend = useCallback((id: string) => {
  const c = cards.find(x => x.id === id);
  if (!c) return;

  const f = c.form;
  // Basic required checks (you already do some; keep them)
  if (!leadId) {
    Alert.alert('Missing lead', 'Lead ID not found.');
    return;
  }
  if (!f.bankName || !f.accountNumber || !f.accountType || !f.statementFrom || !f.statementTo || !f.accountCategory) {
    Alert.alert('Missing info', 'Please fill all required fields.');
    return;
  }

  const from = fromDDMMYYYY(f.statementFrom);
  const to = fromDDMMYYYY(f.statementTo);
  if (monthsBetween(from, to) < 6) {
    Alert.alert('Date range too small', 'Please ensure minimum 6 months of statements.');
    return;
  }

  const payload = {
    lead_id: Number(leadId),
    account_number: String(f.accountNumber).trim(),
    vintage_of_account: buildVintage(f.vintageYears, f.vintageMonths),
    account_type: safeLower(f.accountType),                           
    account_category: f.accountCategory,
    applicant_type,                                                   
    relation_id: Number(relation_id || 0),
    from_date: toSlash(f.statementFrom),                            
    to_date: toSlash(f.statementTo),                                  
    bank_name: f.bankName,
  } as const;

  console.log('payload------------->>',payload);

  dispatch(fetchFinboxInitiateBank(payload));
}, [cards, leadId, applicant_type, relation_id, dispatch]);



  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.screenTitle}>Banking Information</Text>

        {cards.map((c, idx) => (
          <BankFormCard
            key={c.id}
            card={c}
            index={idx}
            styles={styles}
            colors={colors}
            setField={setField}
            toggleCollapse={toggleCollapse}
            toDDMMYYYY={toDDMMYYYY}
            fromDDMMYYYY={fromDDMMYYYY}
            BANK_OPTIONS={BANK_OPTIONS}
            ACCOUNT_TYPES={ACCOUNT_TYPES}
            ACCOUNT_CATEGORIES={ACCOUNT_CATEGORIES}
            onSend={handleSend}
          />
        ))}

        <TouchableOpacity style={styles.addMoreBtn} activeOpacity={0.8} onPress={handleAddMore}>
          <Text style={styles.addMoreText}>Add More</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default BankingInformationScreen;

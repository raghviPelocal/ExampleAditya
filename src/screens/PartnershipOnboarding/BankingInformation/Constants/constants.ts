export interface BankingInfoFormValues {
  bankName: string;
  accountNumber: string;
  vintageYear: string;
  vintageMonth: string;
  accountType: string;
  statementFrom: string;
  statementTo: string;
  accountCategory: string;
}

export const DUMMY_BANKS = [
  { label: 'UNION BANK OF INDIA', value: 'UNION BANK OF INDIA' },
  { label: 'HDFC BANK', value: 'HDFC BANK' },
  { label: 'ICICI BANK', value: 'ICICI BANK' },
];

export const DUMMY_ACCOUNT_TYPES = [
  { label: 'Saving', value: 'Saving' },
  { label: 'Current', value: 'Current' },
];

export const DUMMY_ACCOUNT_CATEGORIES = [
  { label: 'Main Operating Account', value: 'Main Operating Account' },
  { label: 'Secondary Account', value: 'Secondary Account' },
];

export const DUMMY_DEFAULT_VALUES: BankingInfoFormValues = {
  bankName: '',
  accountNumber: '',
  vintageYear: '',
  vintageMonth: '',
  accountType: '',
  statementFrom: '',
  statementTo: '',
  accountCategory: '',
};

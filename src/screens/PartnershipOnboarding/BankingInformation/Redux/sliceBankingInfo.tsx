import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BankingInfoFormValues, DUMMY_DEFAULT_VALUES } from '../Constants/constants';

interface BankingInfoState {
  form: BankingInfoFormValues;
}

const initialState: BankingInfoState = {
  form: DUMMY_DEFAULT_VALUES,
};

const sliceBankingInfo = createSlice({
  name: 'bankingInfo',
  initialState,
  reducers: {
    setForm(state, action: PayloadAction<BankingInfoFormValues>) {
      state.form = action.payload;
    },
    resetForm(state) {
      state.form = DUMMY_DEFAULT_VALUES;
    },
  },
});

export const { setForm, resetForm } = sliceBankingInfo.actions;
export const reducerBankingInfo = sliceBankingInfo.reducer;

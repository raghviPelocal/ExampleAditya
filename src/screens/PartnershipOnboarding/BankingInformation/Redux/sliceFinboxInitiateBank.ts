import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FinboxInitiateBankRequest = {
  lead_id: number;
  account_number: string;
  vintage_of_account: string;     
  account_type: string;           
  account_category: string;      
  applicant_type: 'Applicant' | 'Co-Applicant';
  relation_id: number;
  from_date: string;           
  to_date: string;           
  bank_name: string;
};

export type FinboxInitiateBankResponse = {
  statusCode: number;
  message?: string;
  data?: {
    doc_upload_url?: string;
    [k: string]: any;
  };
};

type State = {
  isLoading: boolean;
  data?: FinboxInitiateBankResponse;
  error: string;
};

const initialState: State = {
  isLoading: false,
  data: undefined,
  error: '',
};

const sliceFinboxInitiateBank = createSlice({
  name: 'sliceFinboxInitiateBank',
  initialState,
  reducers: {
    fetchFinboxInitiateBank(state, _action: PayloadAction<FinboxInitiateBankRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedFinboxInitiateBank(state, action: PayloadAction<FinboxInitiateBankResponse>) {
      state.isLoading = false;
      state.data = action.payload;
      state.error = '';
    },
    errorFetchingFinboxInitiateBank(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearFinboxInitiateBank(state) {
      state.isLoading = false;
      state.data = undefined;
      state.error = '';
    },
  },
});

export const reducerFinboxInitiateBank = sliceFinboxInitiateBank.reducer;
export const {
  fetchFinboxInitiateBank,
  fetchedFinboxInitiateBank,
  errorFetchingFinboxInitiateBank,
  clearFinboxInitiateBank,
} = sliceFinboxInitiateBank.actions;

export type FinboxInitiateBankActions =
  | ReturnType<typeof fetchFinboxInitiateBank>
  | ReturnType<typeof fetchedFinboxInitiateBank>
  | ReturnType<typeof errorFetchingFinboxInitiateBank>
  | ReturnType<typeof clearFinboxInitiateBank>;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CaApplicantBankListRequest = {
  lead_id: number;
};

export type CaApplicantBankListItem = {
  person_name?: string;
  name?: string;
  applicant_type?: 'Applicant' | 'Co-Applicant' | string;
  bank_name?: string;
  account_number?: string | number;
  status?: string;
  link_sent_date?: string;
  response_received_date?: string;
  soft_delete?: boolean | 0 | 1;
  push_back_status?: string;

 
  personName?: string;
  bankName?: string;
  accountNumber?: string | number;
  linkSentDate?: string;
  responseReceivedDate?: string;
  softDelete?: boolean | 0 | 1;
  pushBackStatus?: string;
};

export type CaApplicantBankListResponse = {
  statusCode: number;
  message?: string;
  data?: CaApplicantBankListItem[] | { list?: CaApplicantBankListItem[]; rows?: CaApplicantBankListItem[] } | any;
};

type State = {
  isLoading: boolean;
  response?: CaApplicantBankListResponse;
  error?: string;
};

const initialState: State = {
  isLoading: false,
  response: undefined,
  error: undefined,
};

const slice = createSlice({
  name: 'sliceCaApplicantBankList',
  initialState,
  reducers: {
    fetchCaApplicantBankList(state, _action: PayloadAction<CaApplicantBankListRequest>) {
      state.isLoading = true;
      state.error = undefined;
    },
    fetchedCaApplicantBankList(state, action: PayloadAction<CaApplicantBankListResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = undefined;
    },
    errorFetchingCaApplicantBankList(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaApplicantBankList(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = undefined;
    },
  },
});

export const reducerCaApplicantBankList = slice.reducer;
export const {
  fetchCaApplicantBankList,
  fetchedCaApplicantBankList,
  errorFetchingCaApplicantBankList,
  clearCaApplicantBankList,
} = slice.actions;

export type CaApplicantBankListActions =
  | ReturnType<typeof fetchCaApplicantBankList>
  | ReturnType<typeof fetchedCaApplicantBankList>
  | ReturnType<typeof errorFetchingCaApplicantBankList>
  | ReturnType<typeof clearCaApplicantBankList>;

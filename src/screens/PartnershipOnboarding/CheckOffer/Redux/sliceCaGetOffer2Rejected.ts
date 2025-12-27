import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Offer2RejectedReq {
  lead_id: number;
  pan_number: string;
  mobile: number;
}

export interface Offer2RejectedRes {
  statusCode: number;
  message: string;
  data?: {
    status?: boolean;
    leadId?: number;
    resData?: {
      status?: string;             
      unique_id?: string;          
      ERRORS?: any[];
    };
  };
}

interface State {
  isLoading: boolean;
  response?: Offer2RejectedRes;
  error?: string;
}

const initialState: State = {
  isLoading: false,
  response: undefined,
  error: '',
};

const slice = createSlice({
  name: 'sliceCaGetOffer2Rejected',
  initialState,
  reducers: {
    fetchCaGetOffer2Rejected(state, _action: PayloadAction<Offer2RejectedReq>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaGetOffer2Rejected(state, action: PayloadAction<Offer2RejectedRes>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaGetOffer2Rejected(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaGetOffer2Rejected(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaGetOffer2Rejected = slice.reducer;
export const {
  fetchCaGetOffer2Rejected,
  fetchedCaGetOffer2Rejected,
  errorFetchingCaGetOffer2Rejected,
  clearCaGetOffer2Rejected,
} = slice.actions;

export type Offer2Actions =
  | ReturnType<typeof fetchCaGetOffer2Rejected>
  | ReturnType<typeof fetchedCaGetOffer2Rejected>
  | ReturnType<typeof errorFetchingCaGetOffer2Rejected>
  | ReturnType<typeof clearCaGetOffer2Rejected>;

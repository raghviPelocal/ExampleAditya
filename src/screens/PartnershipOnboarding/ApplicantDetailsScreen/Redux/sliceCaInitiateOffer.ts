import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface InitiateOfferRequest {
  lead_id: number;
  pan_number: string;
  mobile: number;
}

export interface InitiateOfferResponse {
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

interface InitiateOfferState {
  isLoading: boolean;
  response?: InitiateOfferResponse;
  error?: string;
  uniqueId?: string;
}

const initialState: InitiateOfferState = {
  isLoading: false,
  response: undefined,
  error: '',
  uniqueId: undefined,
};

const sliceCaInitiateOffer = createSlice({
  name: 'sliceCaInitiateOffer',
  initialState,
  reducers: {
    fetchCaInitiateOffer(state, _action: PayloadAction<InitiateOfferRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaInitiateOffer(state, action: PayloadAction<InitiateOfferResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
      const uid = action.payload?.data?.resData?.unique_id;
      state.uniqueId = uid || state.uniqueId;
    },
    errorFetchingCaInitiateOffer(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaInitiateOffer(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
      state.uniqueId = undefined;
    },
  },
});

export const reducerCaInitiateOffer = sliceCaInitiateOffer.reducer;
export const {
  fetchCaInitiateOffer,
  fetchedCaInitiateOffer,
  errorFetchingCaInitiateOffer,
  clearCaInitiateOffer,
} = sliceCaInitiateOffer.actions;

export type InitiateOfferActions =
  | ReturnType<typeof fetchCaInitiateOffer>
  | ReturnType<typeof fetchedCaInitiateOffer>
  | ReturnType<typeof errorFetchingCaInitiateOffer>
  | ReturnType<typeof clearCaInitiateOffer>;

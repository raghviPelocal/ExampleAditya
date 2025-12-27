import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Offer1AcceptedRequest {
  lead_id: number;
  pan_number: string; 
  mobile: number;
}

export interface Offer1AcceptedResponse {
  statusCode: number;
  message: string;
  data?: {
    status?: boolean;
    leadId?: number;
    resData?: {
      requestId?: string;
      requestType?: string;
      requestJson?: any;
    };
  };
}

interface Offer1AcceptedState {
  isLoading: boolean;
  response?: Offer1AcceptedResponse;
  error?: string;
}

const initialState: Offer1AcceptedState = {
  isLoading: false,
  response: undefined,
  error: '',
};

const sliceCaGetOffer1Accepted = createSlice({
  name: 'sliceCaGetOffer1Accepted',
  initialState,
  reducers: {
    fetchCaGetOffer1Accepted(state, _action: PayloadAction<Offer1AcceptedRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaGetOffer1Accepted(state, action: PayloadAction<Offer1AcceptedResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaGetOffer1Accepted(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaGetOffer1Accepted(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaGetOffer1Accepted = sliceCaGetOffer1Accepted.reducer;
export const {
  fetchCaGetOffer1Accepted,
  fetchedCaGetOffer1Accepted,
  errorFetchingCaGetOffer1Accepted,
  clearCaGetOffer1Accepted,
} = sliceCaGetOffer1Accepted.actions;

export type Offer1AcceptedActions =
  | ReturnType<typeof fetchCaGetOffer1Accepted>
  | ReturnType<typeof fetchedCaGetOffer1Accepted>
  | ReturnType<typeof errorFetchingCaGetOffer1Accepted>
  | ReturnType<typeof clearCaGetOffer1Accepted>;

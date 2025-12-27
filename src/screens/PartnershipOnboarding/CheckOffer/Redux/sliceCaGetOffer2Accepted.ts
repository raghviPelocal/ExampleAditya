import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Offer2AcceptedRequest {
  lead_id: number;
  pan_number: string;
  mobile: number;
}

export interface Offer2AcceptedResponse {
  statusCode: number;
  message?: string;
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

type State = {
  isLoading: boolean;
  response?: Offer2AcceptedResponse;
  error: string;
};

const initialState: State = {
  isLoading: false,
  response: undefined,
  error: '',
};

const slice = createSlice({
  name: 'sliceCaGetOffer2Accepted',
  initialState,
  reducers: {
    fetchCaGetOffer2Accepted(state, _action: PayloadAction<Offer2AcceptedRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaGetOffer2Accepted(state, action: PayloadAction<Offer2AcceptedResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaGetOffer2Accepted(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaGetOffer2Accepted(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaGetOffer2Accepted = slice.reducer;

export const {
  fetchCaGetOffer2Accepted,
  fetchedCaGetOffer2Accepted,
  errorFetchingCaGetOffer2Accepted,
  clearCaGetOffer2Accepted,
} = slice.actions;

export type Offer2AcceptedActions =
  | ReturnType<typeof fetchCaGetOffer2Accepted>
  | ReturnType<typeof fetchedCaGetOffer2Accepted>
  | ReturnType<typeof errorFetchingCaGetOffer2Accepted>
  | ReturnType<typeof clearCaGetOffer2Accepted>;

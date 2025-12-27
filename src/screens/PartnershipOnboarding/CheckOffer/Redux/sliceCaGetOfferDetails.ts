import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface GetOfferDetailsRequest {
  lead_id: number;
  unique_id: string;
}

export interface GetOfferDetailsResponse {
  statusCode: number;
  message: string;
  data?: {
    status?: boolean;
    leadId?: number;
    resData?: {
      responses?: any[]; 
    };
  };
}

interface GetOfferDetailsState {
  isLoading: boolean;
  response?: GetOfferDetailsResponse;
  error?: string;
}

const initialState: GetOfferDetailsState = {
  isLoading: false,
  response: undefined,
  error: '',
};

const sliceCaGetOfferDetails = createSlice({
  name: 'sliceCaGetOfferDetails',
  initialState,
  reducers: {
    fetchCaGetOfferDetails(state, _action: PayloadAction<GetOfferDetailsRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaGetOfferDetails(state, action: PayloadAction<GetOfferDetailsResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaGetOfferDetails(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaGetOfferDetails(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaGetOfferDetails = sliceCaGetOfferDetails.reducer;
export const {
  fetchCaGetOfferDetails,
  fetchedCaGetOfferDetails,
  errorFetchingCaGetOfferDetails,
  clearCaGetOfferDetails,
} = sliceCaGetOfferDetails.actions;

export type GetOfferDetailsActions =
  | ReturnType<typeof fetchCaGetOfferDetails>
  | ReturnType<typeof fetchedCaGetOfferDetails>
  | ReturnType<typeof errorFetchingCaGetOfferDetails>
  | ReturnType<typeof clearCaGetOfferDetails>;

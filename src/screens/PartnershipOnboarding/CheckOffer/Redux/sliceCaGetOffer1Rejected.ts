// Redux/sliceCaGetOffer1Rejected.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BureauRejectRequest {
  lead_id: number;
  pan_number: string; 
  mobile: number;
}

export interface BureauRejectResponse {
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

interface BureauRejectState {
  isLoading: boolean;
  response?: BureauRejectResponse;
  error?: string;
  requestId?: string;
}

const initialState: BureauRejectState = {
  isLoading: false,
  response: undefined,
  error: '',
  requestId: undefined,
};

const sliceCaGetOffer1Rejected = createSlice({
  name: 'sliceCaGetOffer1Rejected',
  initialState,
  reducers: {
    fetchCaGetOffer1Rejected(state, _action: PayloadAction<BureauRejectRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaGetOffer1Rejected(state, action: PayloadAction<BureauRejectResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
      state.requestId = action.payload?.data?.resData?.requestId || state.requestId;
    },
    errorFetchingCaGetOffer1Rejected(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaGetOffer1Rejected(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
      state.requestId = undefined;
    },
  },
});

export const reducerCaGetOffer1Rejected = sliceCaGetOffer1Rejected.reducer;
export const {
  fetchCaGetOffer1Rejected,
  fetchedCaGetOffer1Rejected,
  errorFetchingCaGetOffer1Rejected,
  clearCaGetOffer1Rejected,
} = sliceCaGetOffer1Rejected.actions;

export type BureauRejectActions =
  | ReturnType<typeof fetchCaGetOffer1Rejected>
  | ReturnType<typeof fetchedCaGetOffer1Rejected>
  | ReturnType<typeof errorFetchingCaGetOffer1Rejected>
  | ReturnType<typeof clearCaGetOffer1Rejected>;

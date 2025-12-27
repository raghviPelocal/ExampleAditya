import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ApplicantsInfoRequest {
  lead_id: number;
}

export interface ApplicantsInfoResponse {
  statusCode: number;
  message: string;
  // API is a bit loose; keep it flexible
  data: any;
}

interface ApplicantsInfoState {
  isLoading: boolean;
  response?: ApplicantsInfoResponse;
  error?: string;
}

const initialState: ApplicantsInfoState = {
  isLoading: false,
  response: undefined,
  error: '',
};

const sliceApplicantsInfo = createSlice({
  name: 'sliceCaApplicantsInfo',
  initialState,
  reducers: {
    fetchCaApplicantsInfo(state, _action: PayloadAction<ApplicantsInfoRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaApplicantsInfo(state, action: PayloadAction<ApplicantsInfoResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaApplicantsInfo(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaApplicantsInfo(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaApplicantsInfo = sliceApplicantsInfo.reducer;
export const {
  fetchCaApplicantsInfo,
  fetchedCaApplicantsInfo,
  errorFetchingCaApplicantsInfo,
  clearCaApplicantsInfo,
} = sliceApplicantsInfo.actions;

export type ApplicantsInfoActions =
  | ReturnType<typeof fetchCaApplicantsInfo>
  | ReturnType<typeof fetchedCaApplicantsInfo>
  | ReturnType<typeof errorFetchingCaApplicantsInfo>
  | ReturnType<typeof clearCaApplicantsInfo>;

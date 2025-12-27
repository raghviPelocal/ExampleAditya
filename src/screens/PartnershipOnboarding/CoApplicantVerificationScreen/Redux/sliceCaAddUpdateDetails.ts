import { createSlice, PayloadAction } from '@reduxjs/toolkit';

/** Request payload the API expects */
export interface CaAddUpdateDetailsRequest {
  lead_id: number;
  ca_id: number;
  dob: string;                 // "DD-MM-YYYY"
  gender: string;              // "Male" | "Female" | "Other" | etc.
  relationship_to_pa: string;  // e.g., "Business Partner"
  digipin?: string;
  pincode: number | string;    // backend accepts number; string is ok if you coerce before send
  state: string;
}

/** Generic response shape from backend */
export interface CaAddUpdateDetailsResponse {
  statusCode: number;
  message: string;
  data?: any;
}

type CaAddUpdateDetailsState = {
  isLoading: boolean;
  response?: CaAddUpdateDetailsResponse;
  error?: string;
};

const initialState: CaAddUpdateDetailsState = {
  isLoading: false,
  response: undefined,
  error: '',
};

const sliceCaAddUpdateDetails = createSlice({
  name: 'sliceCaAddUpdateDetails',
  initialState,
  reducers: {
    fetchCaAddUpdateDetails(state, _action: PayloadAction<CaAddUpdateDetailsRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaAddUpdateDetails(state, action: PayloadAction<CaAddUpdateDetailsResponse>) {
      state.isLoading = false;
      state.response = action.payload;
      state.error = '';
    },
    errorFetchingCaAddUpdateDetails(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaAddUpdateDetailsData(state) {
      state.isLoading = false;
      state.response = undefined;
      state.error = '';
    },
  },
});

export const reducerCaAddUpdateDetails = sliceCaAddUpdateDetails.reducer;

export const {
  fetchCaAddUpdateDetails,
  fetchedCaAddUpdateDetails,
  errorFetchingCaAddUpdateDetails,
  clearCaAddUpdateDetailsData,
} = sliceCaAddUpdateDetails.actions;

export type CaAddUpdateDetailsActions =
  | ReturnType<typeof fetchCaAddUpdateDetails>
  | ReturnType<typeof fetchedCaAddUpdateDetails>
  | ReturnType<typeof errorFetchingCaAddUpdateDetails>
  | ReturnType<typeof clearCaAddUpdateDetailsData>;

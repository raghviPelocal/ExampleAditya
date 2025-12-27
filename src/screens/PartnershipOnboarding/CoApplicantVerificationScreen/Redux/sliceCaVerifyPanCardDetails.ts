
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  InitialStateVerifyPanCardDetails,
  VerifyPanCardDetailsRequest,
  VerifyPanCardDetailsResponse,
} from '../Constants/constants';

const initialState: InitialStateVerifyPanCardDetails = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceVerifyPanCardDetails = createSlice({
  name: 'sliceVerifyPanCardDetails',
  initialState,
  reducers: {
    fetchCaVerifyPanCardDetails(state, action: PayloadAction<VerifyPanCardDetailsRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaVerifyPanCardDetails(state, action: PayloadAction<VerifyPanCardDetailsResponse>) {
      state.isLoading = false;
      state.verificationData = action.payload;
      state.error = '';
    },
    errorFetchingCaVerifyPanCardDetails(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaVerifyPanCardDetailsData(state) {
      state.isLoading = false;
      state.verificationData = undefined;
      state.error = '';
    },
  },
});

export const reducerCaVerifyPanCardDetails = sliceVerifyPanCardDetails.reducer;
export const {
  fetchCaVerifyPanCardDetails,
  fetchedCaVerifyPanCardDetails,
  errorFetchingCaVerifyPanCardDetails,
  clearCaVerifyPanCardDetailsData,
} = sliceVerifyPanCardDetails.actions;

export type VerifyPanCardDetailsActions =
  | ReturnType<typeof fetchCaVerifyPanCardDetails>
  | ReturnType<typeof fetchedCaVerifyPanCardDetails>
  | ReturnType<typeof errorFetchingCaVerifyPanCardDetails>
  | ReturnType<typeof clearCaVerifyPanCardDetailsData>;

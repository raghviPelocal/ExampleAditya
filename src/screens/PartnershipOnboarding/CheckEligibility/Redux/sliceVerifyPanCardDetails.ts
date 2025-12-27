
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
    fetchVerifyPanCardDetails(state, action: PayloadAction<VerifyPanCardDetailsRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedVerifyPanCardDetails(state, action: PayloadAction<VerifyPanCardDetailsResponse>) {
      state.isLoading = false;
      state.verificationData = action.payload;
      state.error = '';
    },
    errorFetchingVerifyPanCardDetails(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearVerifyPanCardDetailsData(state) {
      state.isLoading = false;
      state.verificationData = undefined;
      state.error = '';
    },
  },
});

export const reducerVerifyPanCardDetails = sliceVerifyPanCardDetails.reducer;
export const {
  fetchVerifyPanCardDetails,
  fetchedVerifyPanCardDetails,
  errorFetchingVerifyPanCardDetails,
  clearVerifyPanCardDetailsData,
} = sliceVerifyPanCardDetails.actions;

export type VerifyPanCardDetailsActions =
  | ReturnType<typeof fetchVerifyPanCardDetails>
  | ReturnType<typeof fetchedVerifyPanCardDetails>
  | ReturnType<typeof errorFetchingVerifyPanCardDetails>
  | ReturnType<typeof clearVerifyPanCardDetailsData>;

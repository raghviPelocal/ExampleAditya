import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateVerifyPincodeDetails, VerifyPincodeDetailsRequest, VerifyPincodeDetailsResponse } from '../Constants/constants';

const initialState: InitialStateVerifyPincodeDetails = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceVerifyPincodeDetails = createSlice({
  name: 'verifyPincodeDetails',
  initialState,
  reducers: {
    fetchVerifyPincodeDetails(state, action: PayloadAction<VerifyPincodeDetailsRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedVerifyPincodeDetails(state, action: PayloadAction<VerifyPincodeDetailsResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingVerifyPincodeDetails(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearVerifyPincodeDetailsData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerVerifyPincodeDetails = sliceVerifyPincodeDetails.reducer;
export const {
  fetchVerifyPincodeDetails,
  fetchedVerifyPincodeDetails,
  errorFetchingVerifyPincodeDetails,
  clearVerifyPincodeDetailsData,
} = sliceVerifyPincodeDetails.actions;

export type VerifyPincodeDetailsActions =
  | ReturnType<typeof fetchVerifyPincodeDetails>
  | ReturnType<typeof fetchedVerifyPincodeDetails>
  | ReturnType<typeof errorFetchingVerifyPincodeDetails>
  | ReturnType<typeof clearVerifyPincodeDetailsData>;

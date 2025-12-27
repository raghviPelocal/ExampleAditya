import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateOtpVerification, OtpVerificationRequest, OtpVerificationResponse } from '../Constants/constants';

const initialState: InitialStateOtpVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceMobileOtpVerification = createSlice({
  name: 'sliceMobileOtpVerification',
  initialState,
  reducers: {
    fetchMobileOtpVerification(state, action: PayloadAction<OtpVerificationRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedMobileOtpVerification(state, action: PayloadAction<OtpVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingMobileOtpVerification(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearMobileOtpVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerMobileOtpVerification = sliceMobileOtpVerification.reducer;
export const {
  fetchMobileOtpVerification,
  fetchedMobileOtpVerification,
  errorFetchingMobileOtpVerification,
  clearMobileOtpVerificationData,
} = sliceMobileOtpVerification.actions;

export type MobileOtpVerificationActions =
  | ReturnType<typeof fetchMobileOtpVerification>
  | ReturnType<typeof fetchedMobileOtpVerification>
  | ReturnType<typeof errorFetchingMobileOtpVerification>
  | ReturnType<typeof clearMobileOtpVerificationData>;

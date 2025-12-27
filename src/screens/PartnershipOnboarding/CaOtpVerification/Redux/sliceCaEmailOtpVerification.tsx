import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateEmailOtpVerification, EmailOtpVerificationRequest, EmailOtpVerificationResponse } from '../Constants/constants';

const initialState: InitialStateEmailOtpVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceEmailOtpVerification = createSlice({
  name: 'sliceCaEmailOtpVerification',
  initialState,
  reducers: {
    fetchCaEmailOtpVerification(state, action: PayloadAction<EmailOtpVerificationRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedCaEmailOtpVerification(state, action: PayloadAction<EmailOtpVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingCaEmailOtpVerification(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearCaEmailOtpVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerCaEmailOtpVerification = sliceEmailOtpVerification.reducer;
export const {
  fetchCaEmailOtpVerification,
  fetchedCaEmailOtpVerification,
  errorFetchingCaEmailOtpVerification,
  clearCaEmailOtpVerificationData,
} = sliceEmailOtpVerification.actions;

export type EmailOtpVerificationActions =
  | ReturnType<typeof fetchCaEmailOtpVerification>
  | ReturnType<typeof fetchedCaEmailOtpVerification>
  | ReturnType<typeof errorFetchingCaEmailOtpVerification>
  | ReturnType<typeof clearCaEmailOtpVerificationData>;

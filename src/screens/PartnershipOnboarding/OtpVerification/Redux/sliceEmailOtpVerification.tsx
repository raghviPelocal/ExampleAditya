import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateEmailOtpVerification, EmailOtpVerificationRequest, EmailOtpVerificationResponse } from '../Constants/constants';

const initialState: InitialStateEmailOtpVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceEmailOtpVerification = createSlice({
  name: 'sliceEmailOtpVerification',
  initialState,
  reducers: {
    fetchEmailOtpVerification(state, action: PayloadAction<EmailOtpVerificationRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedEmailOtpVerification(state, action: PayloadAction<EmailOtpVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingEmailOtpVerification(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearEmailOtpVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerEmailOtpVerification = sliceEmailOtpVerification.reducer;
export const {
  fetchEmailOtpVerification,
  fetchedEmailOtpVerification,
  errorFetchingEmailOtpVerification,
  clearEmailOtpVerificationData,
} = sliceEmailOtpVerification.actions;

export type EmailOtpVerificationActions =
  | ReturnType<typeof fetchEmailOtpVerification>
  | ReturnType<typeof fetchedEmailOtpVerification>
  | ReturnType<typeof errorFetchingEmailOtpVerification>
  | ReturnType<typeof clearEmailOtpVerificationData>;

// Redux/sliceEmailVerification.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateEmailVerification, EmailVerificationResponse, SendEmailOtpRequest } from '../Constants/constants';

const initialState: InitialStateEmailVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceEmailVerification = createSlice({
  name: 'sliceEmailVerification',
  initialState,
  reducers: {
    fetchEmailOtp(state, action: PayloadAction<SendEmailOtpRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedEmailOtp(state, action: PayloadAction<EmailVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingEmailOtp(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearEmailVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerEmailVerification = sliceEmailVerification.reducer;
export const {
  fetchEmailOtp,
  fetchedEmailOtp,
  errorFetchingEmailOtp,
  clearEmailVerificationData,
} = sliceEmailVerification.actions;

export type EmailVerificationActions =
  | ReturnType<typeof fetchEmailOtp>
  | ReturnType<typeof fetchedEmailOtp>
  | ReturnType<typeof errorFetchingEmailOtp>
  | ReturnType<typeof clearEmailVerificationData>;

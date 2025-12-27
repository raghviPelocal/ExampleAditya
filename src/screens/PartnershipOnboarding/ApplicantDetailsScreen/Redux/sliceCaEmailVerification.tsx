// Redux/sliceEmailVerification.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateEmailVerification, EmailVerificationResponse, SendEmailOtpRequest } from '../Constants/constants';

const initialState: InitialStateEmailVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceEmailVerification = createSlice({
  name: 'sliceCaEmailVerification',
  initialState,
  reducers: {
    fetchCaEmailOtp(state, action: PayloadAction<SendEmailOtpRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedCaEmailOtp(state, action: PayloadAction<EmailVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingCaEmailOtp(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearCaEmailVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerCaEmailVerification = sliceEmailVerification.reducer;
export const {
  fetchCaEmailOtp,
  fetchedCaEmailOtp,
  errorFetchingCaEmailOtp,
  clearCaEmailVerificationData,
} = sliceEmailVerification.actions;

export type EmailVerificationActions =
  | ReturnType<typeof fetchCaEmailOtp>
  | ReturnType<typeof fetchedCaEmailOtp>
  | ReturnType<typeof errorFetchingCaEmailOtp>
  | ReturnType<typeof clearCaEmailVerificationData>;

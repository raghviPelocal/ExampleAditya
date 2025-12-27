import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateResendEmailOtp, ResendEmailOtpRequest, ResendEmailOtpResponse } from '../Constants/constants';

const initialState: InitialStateResendEmailOtp = {
  isLoading: false,
  resendData: undefined,
  error: '',
};

const sliceResendEmailOtp = createSlice({
  name: 'sliceResendEmailOtp',
  initialState,
  reducers: {
    fetchResendEmailOtp(state, action: PayloadAction<ResendEmailOtpRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedResendEmailOtp(state, action: PayloadAction<ResendEmailOtpResponse>) {
      state.isLoading = false;
      state.resendData = action.payload;
      state.error = '';
    },
    errorResendEmailOtp(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearResendEmailOtp(state) {
      state.isLoading = false;
      state.resendData = undefined;
      state.error = '';
    },
  },
});

export const reducerResendEmailOtp = sliceResendEmailOtp.reducer;
export const {
  fetchResendEmailOtp,
  fetchedResendEmailOtp,
  errorResendEmailOtp,
  clearResendEmailOtp,
} = sliceResendEmailOtp.actions;

export type ResendEmailOtpActions =
  | ReturnType<typeof fetchResendEmailOtp>
  | ReturnType<typeof fetchedResendEmailOtp>
  | ReturnType<typeof errorResendEmailOtp>
  | ReturnType<typeof clearResendEmailOtp>;

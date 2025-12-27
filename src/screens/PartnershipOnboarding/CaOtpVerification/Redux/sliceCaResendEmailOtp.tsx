import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateResendEmailOtp, ResendEmailOtpRequest, ResendEmailOtpResponse } from '../Constants/constants';

const initialState: InitialStateResendEmailOtp = {
  isLoading: false,
  resendData: undefined,
  error: '',
};

const sliceResendEmailOtp = createSlice({
  name: 'sliceCaResendEmailOtp',
  initialState,
  reducers: {
    fetchCaResendEmailOtp(state, action: PayloadAction<ResendEmailOtpRequest>) {
      state.isLoading = true;
      state.error = '';
    },
    fetchedCaResendEmailOtp(state, action: PayloadAction<ResendEmailOtpResponse>) {
      state.isLoading = false;
      state.resendData = action.payload;
      state.error = '';
    },
    errorResendCaEmailOtp(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCaResendEmailOtp(state) {
      state.isLoading = false;
      state.resendData = undefined;
      state.error = '';
    },
  },
});

export const reducerCaResendEmailOtp = sliceResendEmailOtp.reducer;
export const {
  fetchCaResendEmailOtp,
  fetchedCaResendEmailOtp,
  errorResendCaEmailOtp,
  clearCaResendEmailOtp,
} = sliceResendEmailOtp.actions;

export type ResendEmailOtpActions =
  | ReturnType<typeof fetchCaResendEmailOtp>
  | ReturnType<typeof fetchedCaResendEmailOtp>
  | ReturnType<typeof errorResendCaEmailOtp>
  | ReturnType<typeof clearCaResendEmailOtp>;

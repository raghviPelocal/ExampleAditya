import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ResendMobileOtpRequest, ResendMobileOtpResponse, InitialStateResendMobileOtp } from '../Constants/constants';

const initialState: InitialStateResendMobileOtp = {
  isLoading: false,
  resendData: undefined,
  error: '',
};

const sliceResendMobileOtp = createSlice({
  name: 'sliceResendMobileOtp',
  initialState,
  reducers: {
    fetchResendMobileOtp(state, action: PayloadAction<ResendMobileOtpRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedResendMobileOtp(state, action: PayloadAction<ResendMobileOtpResponse>) {
      return { ...state, isLoading: false, resendData: action.payload, error: '' };
    },
    errorResendMobileOtp(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearResendMobileOtp(state) {
      return { ...state, isLoading: false, resendData: undefined, error: '' };
    }
  },
});

export const reducerResendMobileOtp = sliceResendMobileOtp.reducer;
export const {
  fetchResendMobileOtp,
  fetchedResendMobileOtp,
  errorResendMobileOtp,
  clearResendMobileOtp,
} = sliceResendMobileOtp.actions;

export type ResendMobileOtpActions =
  | ReturnType<typeof fetchResendMobileOtp>
  | ReturnType<typeof fetchedResendMobileOtp>
  | ReturnType<typeof errorResendMobileOtp>
  | ReturnType<typeof clearResendMobileOtp>;

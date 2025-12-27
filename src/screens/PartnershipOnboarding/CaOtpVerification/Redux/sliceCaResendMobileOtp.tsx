import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ResendMobileOtpRequest, ResendMobileOtpResponse, InitialStateResendMobileOtp } from '../Constants/constants';

const initialState: InitialStateResendMobileOtp = {
  isLoading: false,
  resendData: undefined,
  error: '',
};

const sliceResendMobileOtp = createSlice({
  name: 'sliceCaResendMobileOtp',
  initialState,
  reducers: {
    fetchCaResendMobileOtp(state, action: PayloadAction<ResendMobileOtpRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedCaResendMobileOtp(state, action: PayloadAction<ResendMobileOtpResponse>) {
      return { ...state, isLoading: false, resendData: action.payload, error: '' };
    },
    errorResendCaMobileOtp(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearCaResendMobileOtp(state) {
      return { ...state, isLoading: false, resendData: undefined, error: '' };
    }
  },
});

export const reducerCaResendMobileOtp = sliceResendMobileOtp.reducer;
export const {
  fetchCaResendMobileOtp,
  fetchedCaResendMobileOtp,
  errorResendCaMobileOtp,
  clearCaResendMobileOtp,
} = sliceResendMobileOtp.actions;

export type ResendMobileOtpActions =
  | ReturnType<typeof fetchCaResendMobileOtp>
  | ReturnType<typeof fetchedCaResendMobileOtp>
  | ReturnType<typeof errorResendCaMobileOtp>
  | ReturnType<typeof clearCaResendMobileOtp>;

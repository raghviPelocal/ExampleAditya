import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateMobileVerification, MobileVerificationResponse, SendOtpRequest } from '../Constants/constants';

const initialState: InitialStateMobileVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceMobileVerification = createSlice({
  name: 'sliceMobileVerification',
  initialState,
  reducers: {
    fetchMobileOtp(state, action: PayloadAction<SendOtpRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedMobileOtp(state, action: PayloadAction<MobileVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingMobileOtp(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearMobileVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerMobileVerification = sliceMobileVerification.reducer;
export const {
  fetchMobileOtp,
  fetchedMobileOtp,
  errorFetchingMobileOtp,
  clearMobileVerificationData,
} = sliceMobileVerification.actions;

export type MobileVerificationActions =
  | ReturnType<typeof fetchMobileOtp>
  | ReturnType<typeof fetchedMobileOtp>
  | ReturnType<typeof errorFetchingMobileOtp>
  | ReturnType<typeof clearMobileVerificationData>;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InitialStateOtpVerification, OtpVerificationRequest, OtpVerificationResponse } from '../Constants/constants';

const initialState: InitialStateOtpVerification = {
  isLoading: false,
  verificationData: undefined,
  error: '',
};

const sliceMobileOtpVerification = createSlice({
  name: 'sliceCaMobileOtpVerification',
  initialState,
  reducers: {
    fetchCaMobileOtpVerification(state, action: PayloadAction<OtpVerificationRequest>) {
      return { ...state, isLoading: true, error: '' };
    },
    fetchedCaMobileOtpVerification(state, action: PayloadAction<OtpVerificationResponse>) {
      return { ...state, isLoading: false, verificationData: action.payload, error: '' };
    },
    errorFetchingCaMobileOtpVerification(state, action: PayloadAction<string>) {
      return { ...state, isLoading: false, error: action.payload };
    },
    clearCaMobileOtpVerificationData(state) {
      return { ...state, isLoading: false, verificationData: undefined, error: '' };
    },
  },
});

export const reducerCaMobileOtpVerification = sliceMobileOtpVerification.reducer;
export const {
  fetchCaMobileOtpVerification,
  fetchedCaMobileOtpVerification,
  errorFetchingCaMobileOtpVerification,
  clearCaMobileOtpVerificationData,
} = sliceMobileOtpVerification.actions;

export type MobileOtpVerificationActions =
  | ReturnType<typeof fetchCaMobileOtpVerification>
  | ReturnType<typeof fetchedCaMobileOtpVerification>
  | ReturnType<typeof errorFetchingCaMobileOtpVerification>
  | ReturnType<typeof clearCaMobileOtpVerificationData>;

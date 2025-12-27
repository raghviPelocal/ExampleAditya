import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStatePhoneVerification,
  OtpResponse,
  RpPhoneVerifyRequest,
} from '../Constants/constants';

const initialState: initialStatePhoneVerification = {
  isLoading: false,
  otpData: undefined,
  otpError: '',
  captchaImage: undefined,
};

const slicePhoneVerification = createSlice({
  name: 'slicePhoneVerification',
  initialState,
  reducers: {
    fetchOtp(state, action: PayloadAction<RpPhoneVerifyRequest>) {
      return {
        ...state,
        isLoading: true,
        loginPayload: action.payload,
      };
    },
    fetchedOtp(state, action: PayloadAction<OtpResponse>) {
      return {
        ...state,
        isLoading: false,
        otpData: action.payload,
      };
    },
    errorFetchingOtp(state, action: PayloadAction<OtpResponse>) {
      return {
        ...state,
        isLoading: false,
        otpError: action.payload.message,
      };
    },
    setCaptchaImage(state, action: PayloadAction<string>) {
      return {
        ...state,
        captchaImage: action.payload,
      };
    },
    clearRpPhoneVerificationData(state) {
      return {
        ...state,
        isLoading: false,
        otpData: undefined,
        otpError: '',
      };
    },
  },
});

export const reducerPhoneVerification = slicePhoneVerification.reducer;
export const {
  fetchOtp,
  fetchedOtp,
  errorFetchingOtp,
  clearRpPhoneVerificationData,
  setCaptchaImage,
} = slicePhoneVerification.actions;

export type PhoneVerificationActions =
  | ReturnType<typeof fetchOtp>
  | ReturnType<typeof fetchedOtp>
  | ReturnType<typeof errorFetchingOtp>
  | ReturnType<typeof setCaptchaImage>
  | ReturnType<typeof clearRpPhoneVerificationData>;

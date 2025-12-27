import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpPhoneOtp,
  RefreshCaptchaResponse,
  RpPhoneOtpRequest,
  RpPhoneOtpVerifyResponse,
  RpPhoneResendOtpRequest,
  RpRefreshCaptchaRequest,
} from '../Constants/constants';
import {OtpResponse} from '@screens/RpOnboarding/ScreenRpPhoneVerification/Constants/constants';

const initialState: initialStateRpPhoneOtp = {
  isLoading: false,
  verifyingOtp: false,
  otpVerifyData: undefined,
  otpVerifyError: '',
  resendOtpData: undefined,
  resendOtpError: '',
  isLoadingCaptcha: false,
  captchaData: undefined,
  captchaDataError: '',
};

const sliceRpPhoneOtp = createSlice({
  name: 'sliceRpPhoneOtp',
  initialState,
  reducers: { 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    verifyRpOtp(state, action: PayloadAction<RpPhoneOtpRequest>) {
      return {
        ...state,
        verifyingOtp: true,
      };
    },
    verifiedRpOtp(state, action: PayloadAction<RpPhoneOtpVerifyResponse>) {
      return {
        ...state,
        verifyingOtp: false,
        otpVerifyData: action.payload,
      };
    },
    errorVerifyingRpOtp(
      state,
      action: PayloadAction<RpPhoneOtpVerifyResponse>,
    ) {
      return {
        ...state,
        verifyingOtp: false,
        otpVerifyError: action.payload.message,
      };
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resendRpOtp(state, action: PayloadAction<RpPhoneResendOtpRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    resendRpOtpSuccess(state, action: PayloadAction<OtpResponse>) {
      return {
        ...state,
        isLoading: false,
        resendOtpData: action.payload,
      };
    },
    errorResendingRpOtp(state, action: PayloadAction<OtpResponse>) {
      return {
        ...state,
        isLoading: false,
        resendOtpError: action.payload.message,
      };
    },
    clearRpPhoneOtpData(state) {
      return {
        ...state,
        verifyingOtp: false,
        isLoading: false,
        otpVerifyData: undefined,
        otpVerifyError: '',
        resendOtpData: undefined,
        resendOtpError: '',
        isLoadingCaptcha: false,
        captchaData: undefined,
        captchaDataError: '',
      };
    },
    refreshRpCaptcha(state, _action: PayloadAction<RpRefreshCaptchaRequest>) {
      return {
        ...state,
        isLoadingCaptcha: true,
      };
    },
    refreshRpCaptchaSuccess(
      state,
      action: PayloadAction<RefreshCaptchaResponse>,
    ) {
      return {
        ...state,
        isLoadingCaptcha: false,
        captchaData: action.payload,
      };
    },
    errorRefreshingRpCaptcha(
      state,
      action: PayloadAction<RefreshCaptchaResponse>,
    ) {
      return {
        ...state,
        isLoadingCaptcha: false,
        captchaDataError: action.payload.message,
      };
    },
  },
});

export const reducerRpPhoneOtp = sliceRpPhoneOtp.reducer;
export const {
  verifyRpOtp,
  verifiedRpOtp,
  errorVerifyingRpOtp,
  resendRpOtp,
  resendRpOtpSuccess,
  errorResendingRpOtp,
  clearRpPhoneOtpData,
  refreshRpCaptcha,
  refreshRpCaptchaSuccess,
  errorRefreshingRpCaptcha,
} = sliceRpPhoneOtp.actions;

export type RpPhoneOtpActions =
  | ReturnType<typeof verifyRpOtp>
  | ReturnType<typeof verifiedRpOtp>
  | ReturnType<typeof errorVerifyingRpOtp>
  | ReturnType<typeof resendRpOtp>
  | ReturnType<typeof resendRpOtpSuccess>
  | ReturnType<typeof errorResendingRpOtp>
  | ReturnType<typeof refreshRpCaptcha>
  | ReturnType<typeof refreshRpCaptchaSuccess>
  | ReturnType<typeof errorRefreshingRpCaptcha>
  | ReturnType<typeof clearRpPhoneOtpData>;

import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateRpEmailOtp,
  RpEmailOtpRequest,
  RpEmailOtpVerifyResponse,
  RpEmailResendOtpRequest,
} from '../Constants/constants';
import {RpEmailResponse} from '@screens/RpOnboarding/ScreenRpEmailVerification/Constants/constants';

const initialState: initialStateRpEmailOtp = {
  isLoading: false,
  isLoadingResend: false,
  emailOtpVerifyData: undefined,
  emailOtpVerifyError: '',
  resendEmailOtpData: undefined,
  resendEmailOtpError: '',
};

const sliceRpEmailOtp = createSlice({
  name: 'sliceRpEmailOtp',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    verifyRpEmailOtp(state, action: PayloadAction<RpEmailOtpRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    verifiedRpEmailOtp(state, action: PayloadAction<RpEmailOtpVerifyResponse>) {
      return {
        ...state,
        isLoading: false,
        emailOtpVerifyData: action.payload,
      };
    },
    errorVerifyingRpEmailOtp(
      state,
      action: PayloadAction<RpEmailOtpVerifyResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        emailOtpVerifyError: action.payload.message,
      };
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resendRpEmailOtp(state, action: PayloadAction<RpEmailResendOtpRequest>) {
      return {
        ...state,
        isLoadingResend: true,
      };
    },
    resendRpEmailOtpSuccess(state, action: PayloadAction<RpEmailResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendEmailOtpData: action.payload,
      };
    },
    errorResendingRpEmailOtp(state, action: PayloadAction<RpEmailResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendEmailOtpError: action.payload.message,
      };
    },
    clearRpEmailOtpData(state) {
      return {
        ...state,
        isLoading: false,
        emailOtpVerifyData: undefined,
        emailOtpVerifyError: '',
        resendEmailOtpData: undefined,
        resendEmailOtpError: '',
        isLoadingResend: false,
      };
    },
  },
});

export const reducerRpEmailOtp = sliceRpEmailOtp.reducer;
export const {
  verifyRpEmailOtp,
  verifiedRpEmailOtp,
  errorVerifyingRpEmailOtp,
  resendRpEmailOtp,
  resendRpEmailOtpSuccess,
  errorResendingRpEmailOtp,
  clearRpEmailOtpData,
} = sliceRpEmailOtp.actions;

export type RpEmailOtpActions =
  | ReturnType<typeof verifyRpEmailOtp>
  | ReturnType<typeof verifiedRpEmailOtp>
  | ReturnType<typeof errorVerifyingRpEmailOtp>
  | ReturnType<typeof resendRpEmailOtp>
  | ReturnType<typeof resendRpEmailOtpSuccess>
  | ReturnType<typeof errorResendingRpEmailOtp>
  | ReturnType<typeof clearRpEmailOtpData>;

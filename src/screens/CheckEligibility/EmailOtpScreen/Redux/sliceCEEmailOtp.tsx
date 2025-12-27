import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CEEmailOtpRequest,
  CEEmailOtpVerifyResponse,
  CEEmailResendOtpRequest,
  initialStateCEEmailOtp,
} from '../Constants/constants';
import {CEEmailResponse} from '@screens/CheckEligibility/CheckEligibilityEmailVerification/Constants/constants';

const initialState: initialStateCEEmailOtp = {
  isLoading: false,
  isLoadingResend: false,
  ceEmailOtpVerifyData: undefined,
  ceEmailOtpVerifyError: '',
  resendCEEmailOtpData: undefined,
  resendCEEmailOtpError: '',
};

const sliceCEEmailOtp = createSlice({
  name: 'sliceRCEEmailOtp',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    verifyCEEmailOtp(state, action: PayloadAction<CEEmailOtpRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    verifiedCEEmailOtp(state, action: PayloadAction<CEEmailOtpVerifyResponse>) {
      return {
        ...state,
        isLoading: false,
        ceEmailOtpVerifyData: action.payload,
      };
    },
    errorVerifyingCEEmailOtp(
      state,
      action: PayloadAction<CEEmailOtpVerifyResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceEmailOtpVerifyError: action.payload.message,
      };
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resendCEEmailOtp(state, action: PayloadAction<CEEmailResendOtpRequest>) {
      return {
        ...state,
        isLoadingResend: true,
      };
    },
    resendCEEmailOtpSuccess(state, action: PayloadAction<CEEmailResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendCEEmailOtpData: action.payload,
      };
    },
    errorResendingCEEmailOtp(state, action: PayloadAction<CEEmailResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendCEEmailOtpError: action.payload.message,
      };
    },
    clearCEEmailOtpData(state) {
      return {
        ...state,
        isLoading: false,
        isLoadingResend: false,
        ceEmailOtpVerifyData: undefined,
        ceEmailOtpVerifyError: '',
        resendCEEmailOtpData: undefined,
        resendCEEmailOtpError: '',
      };
    },
  },
});

export const reducerCEEmailOtp = sliceCEEmailOtp.reducer;
export const {
  verifyCEEmailOtp,
  verifiedCEEmailOtp,
  errorVerifyingCEEmailOtp,
  resendCEEmailOtp,
  resendCEEmailOtpSuccess,
  errorResendingCEEmailOtp,
  clearCEEmailOtpData,
} = sliceCEEmailOtp.actions;

export type CEEmailOtpActions =
  | ReturnType<typeof verifyCEEmailOtp>
  | ReturnType<typeof verifiedCEEmailOtp>
  | ReturnType<typeof errorVerifyingCEEmailOtp>
  | ReturnType<typeof resendCEEmailOtp>
  | ReturnType<typeof resendCEEmailOtpSuccess>
  | ReturnType<typeof errorResendingCEEmailOtp>
  | ReturnType<typeof clearCEEmailOtpData>;

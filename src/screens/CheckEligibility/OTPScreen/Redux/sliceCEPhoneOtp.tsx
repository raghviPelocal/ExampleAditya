import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  CEPhoneOtpRequest,
  CEPhoneOtpVerifyResponse,
  CEPhoneResendOtpRequest,
  initialStateCEPhoneOtp,
} from '../Constants/constants';
import {CEOtpResponse} from '@screens/CheckEligibility/MobileScreen/Constants/constants';

const initialState: initialStateCEPhoneOtp = {
  isLoading: false,
  isLoadingResend: false,
  ceOtpVerifyData: undefined,
  ceOtpVerifyError: '',
  resendCEOtpData: undefined,
  resendCEOtpError: '',
  ceLeadDataId: 0,
  ceCompletedSteps: 0,
  ceCibilScore: '',
  ceMobileNo: '',
  ceEmail: '',
};

const sliceCEPhoneOtp = createSlice({
  name: 'sliceCEPhoneOtp',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    verifyCeOtp(state, action: PayloadAction<CEPhoneOtpRequest>) {
      return {
        ...state,
        isLoading: true,
      };
    },
    verifiedCeOtp(state, action: PayloadAction<CEPhoneOtpVerifyResponse>) {
      return {
        ...state,
        isLoading: false,
        ceOtpVerifyData: action.payload,
      };
    },
    errorVerifyingCeOtp(
      state,
      action: PayloadAction<CEPhoneOtpVerifyResponse>,
    ) {
      return {
        ...state,
        isLoading: false,
        ceOtpVerifyError: action.payload.message,
      };
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    resendCeOtp(state, action: PayloadAction<CEPhoneResendOtpRequest>) {
      return {
        ...state,
        isLoadingResend: true,
      };
    },
    resendCeOtpSuccess(state, action: PayloadAction<CEOtpResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendCEOtpData: action.payload,
      };
    },
    errorResendingCeOtp(state, action: PayloadAction<CEOtpResponse>) {
      return {
        ...state,
        isLoadingResend: false,
        resendCEOtpError: action.payload.message,
      };
    },
    setCELeadDataId(state, action: PayloadAction<number>) {
      return {
        ...state,
        ceLeadDataId: action.payload,
      };
    },
    setCECompletedSteps(state, action: PayloadAction<number>) {
      return {
        ...state,
        ceCompletedSteps: action.payload,
      };
    },
    setCECibilScore(state, action: PayloadAction<string>) {
      return {
        ...state,
        ceCibilScore: action.payload,
      };
    },
    setCEMobileNo(state, action: PayloadAction<string>) {
      return {
        ...state,
        ceMobileNo: action.payload,
      };
    },
    setCEEmail(state, action: PayloadAction<string>) {
      return {
        ...state,
        ceEmail: action.payload,
      };
    },
    clearCePhoneOtpData(state) {
      return {
        ...state,
        isLoading: false,
        isLoadingResend: false,
        ceOtpVerifyData: undefined,
        ceOtpVerifyError: '',
        resendCEOtpData: undefined,
        resendCEOtpError: '',
      };
    },
  },
});

export const reducerCEPhoneOtp = sliceCEPhoneOtp.reducer;
export const {
  verifyCeOtp,
  verifiedCeOtp,
  errorVerifyingCeOtp,
  resendCeOtp,
  resendCeOtpSuccess,
  errorResendingCeOtp,
  clearCePhoneOtpData,
  setCELeadDataId,
  setCECompletedSteps,
  setCECibilScore,
  setCEEmail,
  setCEMobileNo,
} = sliceCEPhoneOtp.actions;

export type CEPhoneOtpActions =
  | ReturnType<typeof verifyCeOtp>
  | ReturnType<typeof verifiedCeOtp>
  | ReturnType<typeof errorVerifyingCeOtp>
  | ReturnType<typeof resendCeOtp>
  | ReturnType<typeof resendCeOtpSuccess>
  | ReturnType<typeof errorResendingCeOtp>
  | ReturnType<typeof clearCePhoneOtpData>
  | ReturnType<typeof setCELeadDataId>
  | ReturnType<typeof setCECibilScore>
  | ReturnType<typeof setCEEmail>
  | ReturnType<typeof setCEMobileNo>
  | ReturnType<typeof setCECompletedSteps>;
